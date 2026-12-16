# API and worker engineering

## Define the contract before the handler

For a changed route, identify caller, scope, input limits, response fields, status
codes, retry semantics and compatibility with deployed clients. Validate requests
at the boundary. Allowlist writable and returned fields separately. Derive identity
from the authenticated session. Keep domain decisions in a use case. Preserve error
codes across clients while excluding internals from public messages.

Use the service's OpenAPI contract to check old clients, generate types and detect
breaking changes. Test a normal request, invalid input, denied access, cancellation
and retry. Version a breaking change with a migration window.

## Set resource limits end to end

- Allocate the caller deadline across queueing, pool acquisition, queries, external
  calls and response delivery. Propagate remaining time. Cancel abandoned work and
  release resources in cleanup paths.
- Reuse bounded clients through the FastAPI lifespan. Keep CPU inference and
  blocking calls off the event loop. Bound task fan-out. Avoid gathering a task
  per row of a large result.
- Limit body sizes, page sizes, per-tenant work and open streams. Use backpressure
  for slow readers. Distinguish caller quota exhaustion from service saturation.
  Supply retry guidance where safe.
- Retry transient failures at one layer within the original deadline. Apply
  [backoff and jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/).
  For ambiguous writes, look up the original operation before issuing another one.

## Survive an interrupted workflow

For durable work, commit domain changes and an outbox entry together. Use a
bounded queue, a lease or ownership rule, retry budget, dead-letter handling and
operator-visible reconciliation. Deduplicate consumer effects. Acknowledge after
durable processing. An in-process background task is appropriate for disposable work.

For incoming webhooks, verify signatures against the required raw payload with
the provider's supported library, enforce freshness where applicable, and deduplicate
the event ID before state transitions. Test duplicate, late and out-of-order delivery.

Simulate worker exit after the external effect and before acknowledgement. A
replacement worker must reconcile the same operation without duplicate effects.
Drain active requests on shutdown and verify old and new versions can coexist.
