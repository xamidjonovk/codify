# Clean code and verification

## Review the smallest behavior-changing diff

- Match local naming, types, formatters and public contracts. Give a function
  one coherent responsibility. Put policy in the owning domain and translation
  at the edge. Prefer explicit transitions and immutable values for shared state.
- Check the closest callers before extracting or replacing logic. Centralize
  repeated business rules. Keep distinct policies separate even if today's code
  looks similar. Explain why a non-obvious invariant exists.
- Validate untrusted inputs once per trust boundary. Use actionable error types.
  Preserve causes internally and redact public errors. Handle cancellation,
  retries and cleanup explicitly. Remove unused paths and debug output.
- Keep a dependency only when it solves a real need. Check maintenance,
  compatibility, license, lockfile, bundle or image size and runtime privileges.

## Choose tests by failure mode

| Change | Minimum useful evidence |
| --- | --- |
| Calculation or state rule | Boundary cases and invariant tests, including invalid transitions |
| Persistence or migration | Real database, representative old data, conflicting writes and restart |
| Public contract | Compatibility with an old client plus valid and denied calls |
| UI | User task from normal entry point, keyboard, mobile and failed save |
| External side effect | Timeout after commit, duplicate delivery and recovery |
| Model or prompt | Held-out task cases and explicit policy checks |
| Settings | Test default and custom settings with and without the provider. Check correctness, latency, cost and unexpected calls |
| Hot path | Same workload before and after, including tail latency and errors |

Use deterministic clocks, controlled randomness and synthetic fixtures. Mock only
the boundary outside the test's purpose. Preserve existing assertions. Verify
a bug test fails on the old behavior when feasible. Investigate flaky tests with
repeatable seeds and logs. Keep targeted checks fast and run the applicable wider
suite before handoff.

## Challenge the implementation

Review the final diff from the caller's perspective. Trace an expired permission,
a stale client, a cancellation and a second concurrent request wherever relevant.
Check whether an assertion would catch a faulty implementation. Reconcile new
configuration and generated contracts with the actual runtime. Fix material issues
and rerun affected checks. Report remaining limitations precisely.
