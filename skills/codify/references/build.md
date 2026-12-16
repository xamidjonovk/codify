# Ship a thin working slice

Inspect the current behavior at its public entry point. Preserve unrelated edits,
established contracts and older persisted data. Reproduce bugs before changing code.
For greenfield work, test the riskiest assumption in a small reversible experiment.

## Turn a request into a check

For substantial changes, borrow the specification, planning and task breakdown
from [Spec Kit](https://github.com/github/spec-kit). Write a precondition, action,
expected result and failure case per independent outcome.

> One seat remains. Two operators submit different bookings concurrently.
> Exactly one booking commits. The other sees a conflict and the updated count.
> Retrying the successful request returns its original result.

## Implement and verify

1. Identify the module owning the rule and data. Organize a modular monolith
   around business capabilities. Keep domain decisions independent of HTTP,
   persistence and model providers. Communicate through explicit interfaces.
2. Define the contract and its error behavior. Add a focused regression check
   when existing tests miss the risk. Prove it detects the original failure.
3. Reuse existing components and libraries, use descriptive names and validate
   at boundaries. Keep the diff narrow. Add abstractions when two real callers
   need them or an isolated dependency improves testability.
4. Exercise the normal entry point through persistence and reload. Check
   concurrent actions, old clients and partial failure. Inspect the diff and
   resolve regressions before moving to the next outcome.
5. If a failure repeats, isolate it, collect new evidence and test one hypothesis.
   Use [systematic debugging](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging)
   when useful. Keep assertions meaningful.

Use [incremental delivery](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
to leave a working checkpoint between sessions. Justify queues, extra services,
GPUs and caches with measured bottlenecks, failure behavior and operating cost.
