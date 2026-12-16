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
