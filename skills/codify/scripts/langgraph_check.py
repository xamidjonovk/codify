# /// script
# requires-python = ">=3.11"
# dependencies = ["langgraph==1.3.3"]
# ///
"""Offline orchestration checks after dependency setup. All tools and approvals are simulated."""

import unittest
from typing import Annotated, TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, Send, interrupt


def merge(left: dict, right: dict) -> dict:
    for key in left.keys() & right.keys():
        if left[key] != right[key]:
            raise ValueError("Conflicting evidence")
    return left | right


class State(TypedDict, total=False):
    request: str
    remaining: int
    rounds: int
    evidence: Annotated[dict[str, str], merge]
    status: str


class Job(TypedDict):
    task: str
    attempt: int


def build(workers, receipts, lose_response=False, can_save=lambda key: True):
    """A coordinator checks independent inventory and pricing evidence before saving a quote."""
    def missing(state):
        return sorted(workers.keys() - state.get("evidence", {}).keys())

    def plan(state: State):
        pending = missing(state)
        if not workers:
            return {"status": "blocked"}
        if not pending:
            return {"status": "review"}
        if len(pending) > state["remaining"]:
            return {"status": "budget"}
        return {"status": "work", "remaining": state["remaining"] - len(pending),
                "rounds": state.get("rounds", 0) + 1}

    def route(state: State):
        if state["status"] == "work":
            return [Send("worker", Job(task=k, attempt=state["rounds"])) for k in missing(state)]
        return "review" if state["status"] == "review" else END

    def worker(job: Job):
        key = job["task"]
        # Only a simulated transient failure is retried. Permanent errors propagate.
        try:
            value = workers[key](job["attempt"])
        except TimeoutError:
            return {"evidence": {}}
        return {"evidence": {key: value}}

    def review(state: State):
        proposal = {"request": state["request"], "evidence": state["evidence"]}
        decision = interrupt(proposal)
        # The test harness plays an authenticated reviewer. Never trust a client echo in production.
        return {"status": "approved" if decision == proposal else "denied"}

    def save(state: State):
        # Simulate a provider that enforces a unique operation key and rejects changed payloads.
        key, payload = state["request"], state["evidence"]
        if not can_save(key):
            return {"status": "denied"}
        if key in receipts and receipts[key] != payload:
            raise ValueError("Operation changed")
        if key not in receipts:
            receipts[key] = payload.copy()
            if lose_response:
                raise TimeoutError("Response lost after write")
        return {"status": "saved"}

    graph = StateGraph(State)
    for fn in (plan, worker, review, save):
        graph.add_node(fn.__name__, fn)
    graph.add_edge(START, "plan")
    graph.add_conditional_edges("plan", route)
    graph.add_edge("worker", "plan")
    graph.add_conditional_edges("review", lambda s: "save" if s["status"] == "approved" else END)
    graph.add_edge("save", END)
    return graph.compile(checkpointer=InMemorySaver())


class WorkflowChecks(unittest.TestCase):
    def setUp(self):
        self.config = {"configurable": {"thread_id": "test-thread"}, "recursion_limit": 16}
        self.start = {"request": "quote-1", "remaining": 3}
        self.receipts = {}
        self.workers = {"stock": lambda n: "available", "price": lambda n: "USD 20"}

    def test_retry_only_missing_work_and_pause_before_effect(self):
        def price(attempt):
            if attempt == 1:
                raise TimeoutError
            return "USD 20"

        graph = build({**self.workers, "price": price}, self.receipts)
        paused = graph.invoke(self.start, self.config)
        self.assertEqual((paused["rounds"], paused["remaining"]), (2, 0))
        self.assertFalse(self.receipts)
        proposal = paused["__interrupt__"][0].value
        result = graph.invoke(Command(resume=proposal), self.config)
        self.assertEqual(result["status"], "saved")
        self.assertEqual(self.receipts, {"quote-1": {"stock": "available", "price": "USD 20"}})

    def test_budget_stops_repeated_timeout(self):
        def unavailable(attempt):
            raise TimeoutError

        graph = build({**self.workers, "price": unavailable}, self.receipts)
        result = graph.invoke(self.start, self.config)
        self.assertEqual((result["status"], result["remaining"]), ("budget", 0))
        self.assertFalse(self.receipts)

    def test_denial_and_changed_approval_cannot_write(self):
        for decision in (False, {"request": "quote-2", "evidence": {}}):
            graph = build(self.workers, self.receipts)
            graph.invoke(self.start, self.config)
            result = graph.invoke(Command(resume=decision), self.config)
            self.assertEqual(result["status"], "denied")
            self.assertFalse(self.receipts)

    def test_permission_revoked_while_paused(self):
        allowed = {"quote-1"}
        graph = build(self.workers, self.receipts, can_save=allowed.__contains__)
        proposal = graph.invoke(self.start, self.config)["__interrupt__"][0].value
        allowed.clear()
        result = graph.invoke(Command(resume=proposal), self.config)
        self.assertEqual(result["status"], "denied")
        self.assertFalse(self.receipts)

    def test_missing_workers_cannot_create_an_empty_quote(self):
        graph = build({}, self.receipts)
        self.assertEqual(graph.invoke(self.start, self.config)["status"], "blocked")
        self.assertFalse(self.receipts)

    def test_lost_response_resumes_without_duplicate_write(self):
        graph = build(self.workers, self.receipts, lose_response=True)
        proposal = graph.invoke(self.start, self.config)["__interrupt__"][0].value
        with self.assertRaisesRegex(TimeoutError, "after write"):
            graph.invoke(Command(resume=proposal), self.config)
        receipt = self.receipts["quote-1"]
        result = graph.invoke(None, self.config)
        self.assertEqual(result["status"], "saved")
        self.assertIs(self.receipts["quote-1"], receipt)
        self.assertEqual(len(self.receipts), 1)

    def test_replayed_and_conflicting_evidence(self):
        self.assertEqual(merge({"price": "a"}, {"price": "a"}), {"price": "a"})
        with self.assertRaises(ValueError):
            merge({"price": "a"}, {"price": "b"})


if __name__ == "__main__":
    unittest.main()
