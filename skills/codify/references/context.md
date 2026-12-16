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
