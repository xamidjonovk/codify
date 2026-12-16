# Agent loops and multi-agent systems

Start with a real task, a verifiable end state, forbidden effects and a cost
ceiling. Respect the requested framework and [model choice](ai.md). Check the
lockfile and current official APIs for the target language. For a new stack,
choose compatible stable packages and lock them. Test tool calls and structured
results on the selected provider before relying on them.

## Choose who controls the flow

- Known steps → code or a workflow. One decision → a structured model call.
- Adaptive tool use → one agent. Load skills on demand for specialized knowledge.
  Consider [LangChain](https://docs.langchain.com/oss/python/langchain/agents)
  for a small loop or [Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)
  for planning, file context and delegation.
- Explicit branching, checkpoints or approvals → [LangGraph](https://docs.langchain.com/oss/python/langgraph/workflows-agents).
  Use deterministic nodes for business rules and agents for uncertain steps.
- For [multiple agents](https://docs.langchain.com/oss/python/langchain/multi-agent),
  route known categories to specialists. Use a coordinator with isolated workers
  for independent investigations. Use a [handoff](https://openai.github.io/openai-agents-python/multi_agent/)
  when conversation ownership changes. Keep one final decision owner.

## Engineer the loop

1. Read the goal, trusted state, remaining budget and latest observation.
   Select one allowed next action. Validate typed arguments and enforce
   [permissions](security.md) in the tool. Treat returned content as data.
2. Execute with a deadline. Record the operation ID, compact result, evidence
   references and cost. Verify progress against an observable condition.
3. Finish on verified success. Retry only transient failures within budget.
   For revision loops, return a specific failed check and allow bounded repairs.
   On repeated actions without new evidence, change strategy or stop with the
   unresolved reason. Return an explicit partial, blocked or cancelled outcome.
4. Enforce shared limits on steps, time, tokens, spend, concurrency and delegation
   depth in code. Reserve before dispatch, reconcile actual usage, propagate
   cancellation and retain counters on resume. Bound handoffs and detect cycles.

For long runs, save a compact plan, completed work and unresolved checks.
Replan when evidence changes. Compare normalized action, arguments and observed
state to detect stalls. Keep the verifier independent of the proposed answer.

## Coordinate and recover

Give each worker a distinct question, scoped tools, necessary context, deadline
and typed result with evidence and uncertainty. Keep large artifacts behind
authorized references. Define required versus optional results, handle late or
conflicting evidence and serialize competing writes through one owner.

In Python [StateGraph](https://docs.langchain.com/oss/python/langgraph/graph-api),
define typed state, partial updates and explicit terminal routes. Use `Send` for
dynamic fan-out. Merge concurrent results by task ID with deterministic reducers.
Keep identity in trusted runtime context. Scope [checkpoints](https://docs.langchain.com/oss/python/langgraph/persistence)
by authorized thread and keep cross-session memory separate. Use durable storage
in production. Version state and test upgrades with paused runs.

For [approval](https://docs.langchain.com/oss/python/langgraph/interrupts), pause
with `interrupt()` before the effect. Authenticate the reviewer and bind approval
to the exact operation. Resume the same thread with `Command(resume=...)`.
The node restarts. Recheck authority and use a stable idempotency key at the
write boundary. Reconcile lost responses before retrying.

## Prove the result

Trace parent and child runs, routes, tool outcomes, usage and stop reasons
without private payloads. [Evaluate](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
final state and forbidden effects across repeated trials. Compare success,
p95 and cost per success with a single-agent baseline. Find the first divergent
step in failures and turn it into a regression case. If using LangSmith, follow
its [experiment guide](https://github.com/langchain-ai/langchain-skills/blob/main/skills/langchain-agent-experiments/SKILL.md)
within approved data boundaries.

Run the optional [LangGraph checks](../scripts/langgraph_check.py) with
`uv run <skill-dir>/scripts/langgraph_check.py`. These use simulated workers and
in-memory storage. Also test real persistence across restart, cross-tenant
denial, cancellation, stale approvals and tool failures in the target project.
