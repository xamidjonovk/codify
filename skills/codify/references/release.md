# Release evidence

Select checks proportional to the change. Preserve a failing case for every
material regression. Run the applicable formatter, lint, type checks, unit tests,
real PostgreSQL integration, contracts, browser flows and production build.
Distinguish mocks from live integrations. Include cross-tenant access, replay
and malformed tool arguments where applicable.

## Capacity

Define the environment, dataset, request mix, concurrency, throughput, duration,
tail latency and tolerated errors before testing. For unknown traffic, document
assumptions and ramp gradually. Use a safe staging environment and
[k6 thresholds](https://grafana.com/docs/k6/latest/using-k6/thresholds/) or existing
instrumentation. Simulate metered providers for load tests and report that boundary.

During peak, spike and soak tests, track p50, p95, p99, throughput, errors, pool
waits, event-loop lag, queue times, CPU, RAM and unit cost. Exercise slow databases,
provider loss, saturated queues and disconnected clients. Bound retries to transient
idempotent work with backoff and jitter. Check recovery and resource reclamation.
Report the highest stable load observed and the first failed threshold.

## Rollout

Trace API, database, worker and model time without private payloads. Check health,
readiness, resource limits, rollback triggers and old client compatibility. Verify
authorization before rollout. For an approved staged rollout, start small, observe
and follow the rollback plan on regression.

## Handoff

For each acceptance criterion, supply the observed outcome, reproducible evidence
and status (passed, failed, unverified or inapplicable). Include screenshots for UI,
environment for benchmarks and recovery steps for migrations. Explain unresolved
impact. Block release on broken critical paths, unauthorized actions or data loss.

## Operational handoff

For a production change, name the release owner, alert destination, first safe
mitigation, data recovery method and rollback threshold. Validate configuration
at startup. Build once and promote the same immutable artifact through environments.
Use least-privilege identities and separate long-lived user data from rebuildable
state. Exercise restore, graceful shutdown and version skew on isolated infrastructure.

Before sign-off, connect each material claim to a test, trace, measurement or
documented limitation. State the narrowest workload actually validated. If a
benchmark, device or service is unavailable, continue independent checks and
identify the unresolved acceptance case. Keep secrets, customer identifiers and
raw private logs out of evidence.
