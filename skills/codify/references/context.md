# Keep the working set small

## Find the minimum useful context

- Start with the request, local instructions, changed paths and nearest test.
  Follow symbols to the caller, boundary and implementation. Expand only when
  evidence crosses that boundary. Use a language server or targeted search.
- Keep [AGENTS.md](https://developers.openai.com/codex/guides/agents-md/) and
  CLAUDE.md focused on project-specific commands and hidden constraints. Use
  a single canonical source where supported. Avoid copying this skill into either.
- Use generators for types and clients. Check the installed library version
  before looking up APIs. Send only public, focused queries to a documentation
  tool such as [Context7](https://github.com/upstash/context7).
- For verbose tools, use native summaries or an existing [RTK](https://github.com/rtk-ai/rtk)
  installation. Preserve status codes, the failing test and first causal error.
  Read original output when a summary loses detail. Keep global hooks opt-in.

## Control cost without losing evidence

Use deterministic tools for search, formatting and extraction. When model
selection is available, use a measured lower-cost model for routine work and
reserve deeper reasoning for ambiguous decisions and failures. Avoid duplicate
investigations. If the provider supports [prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching/),
place stable instructions first. Measure cache hits from telemetry.

At a session boundary, retain the decision, modified paths, test results, first
unresolved failure and next action. Reconcile that note with the diff on resume.
Use [progressive disclosure](https://agentskills.io/specification) for optional modules.

Compare equivalent tasks from the same starting commit, model and acceptance suite.
Track input, cached input, output, retries, time and billed cost for each run.
Separate coding costs from the application's AI bill. Divide all attempt costs
by accepted tasks. If none pass, report failure. Reject a cheaper configuration
when quality or correctness regresses.

## Reduce work on each turn

Keep the stable goal, current acceptance case and unresolved failure in view.
Start with file names and symbol references. Read a small range around the matching
callers. Reopen a file only when the diff or new evidence warrants it. Batch independent
reads. Prefer a patch to regenerating a file and a test name to a repeated test log.
Keep generated output, lockfiles, private traces and large snapshots out of prompts
unless a specific value is needed. Use local deterministic tools for comparisons.

When a task grows, checkpoint at a tested boundary. Example: “C with review
approved. Booking conflict handled in reservations. Concurrent test passes.
Next: check stale mobile client.” Carry outstanding constraints across summaries.

## Compare two runs

When matching agent telemetry exists, use the optional Node.js 20+ script
`node <skill-dir>/scripts/compare.mjs baseline.json candidate.json`. Each file
is an array with one row per task. Use the same unique task IDs and include all
attempts, tool calls and retries in that task's totals.

```json
[{"id":"booking","model":"agent-v1","commit":"abc123","acceptanceSuiteHash":"def456","currency":"USD",
  "input":2300,"cached":400,"output":600,"cost":0.019,"accepted":true}]
```

Use the coding model version, starting commit, digest of the acceptance tests
and criteria, and one billing currency. Replace example values with actual
metadata. Input includes cached tokens. Use actual charges including retries.
Set acceptance from test evidence. Keep task data private.

The script compares supplied metadata per task. Missing or unequal fields,
lost passes or zero accepted tasks yield totals without percentages (exit 1).
Invalid inputs, including mixed currencies in a run, exit 2. Never invent
missing values. Results apply only to the measured tasks.
