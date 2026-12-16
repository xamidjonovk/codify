# Model quality, reliability and cost

Define the task, the parts handled by deterministic code and what to do when
evidence is weak. Keep arithmetic, permissions, state transitions and payments
in application code.

## Provider choice

For new LLM features without a specified provider, evaluate
[DeepSeek V4.1 Flash on OpenRouter](https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214)
as an initial candidate. Keep the model ID configurable
(`deepseek/deepseek-v4.1-flash-1214`). Verify availability, parameters, price
and retention at implementation time. Use a backend adapter, server-side keys,
streaming, timeouts, an allowed [provider list](https://openrouter.ai/docs/guides/routing/provider-selection)
and controlled fallback. Require compatible parameters when necessary and
validate structured outputs on the server.

## Evidence and limits

Add retrieval when answers require sources. Check permissions before retrieval,
including stale caches and revoked documents. Start with PostgreSQL full-text
search and measure retrieval quality and latency before adding vectors, hybrid
search or reranking. Check important claims against accessible evidence. Ask for
clarification when evidence is insufficient. Evaluate each target language.

Bound tokens, elapsed time, tool calls and money per request. Check quotas before
costly work. Stop repeated calls without progress and cancel abandoned work.
Reconcile ambiguous side effects before retrying. Explain partial outcomes.

## Regression suite

Include correct answers, missing evidence, invalid formats, indirect instructions,
unauthorized actions and revoked access. Record model, prompt and retrieval versions
with task success, unsupported claims, latency and cost per accepted answer.
Block release on unauthorized actions.

## Earn the extra inference call

Establish a deterministic baseline for routing, extraction and validation. Add
a model only where it improves held-out outcomes. Prefer the smallest model that
passes the same quality and safety checks. Set ceilings for context, generated
tokens, tool rounds, concurrency, retries and cost per completed task. Stream
only content safe to display. Require confirmed tool results before making claims.

For retrieval, filter by authorization before ranking and include tenant, access
version, locale, model and source version in relevant cache boundaries. Invalidate
on deletion and revocation. Measure retrieval recall separately from grounded answer
quality. Keep private context isolated. Treat memory writes as explicit, scoped
and deletable operations. Do not promote arbitrary model output into policy.

## Evaluate before switching

Use versioned [evaluation cases](https://developers.openai.com/api/docs/guides/evaluation-best-practices/)
with representative tasks, difficult slices, refusal cases and independently reviewed
expected results. Separate tuning examples from holdouts. Measure task success,
false actions, unsupported claims, abstention quality, first useful output, p95
completion and spend per accepted result. Run repeated trials for variable outputs.
Use deterministic checks for hard constraints and human review to calibrate
qualitative scoring. Block a candidate on critical failures even if averages improve.
Keep rollback independent for prompts, models, retrieval indexes and tool schemas.
