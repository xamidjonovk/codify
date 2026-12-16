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

Before promoting a prototype, verify production auth, durable storage, concurrent
sessions and restart recovery. Compare saved settings with live provider state.
Correct stale setup and recovery instructions.

Trace API, database, worker and model time without private payloads. Check health,
readiness, resource limits and old clients. Follow the project's release path
within existing authorization. Stage changes gradually and roll back on agreed
triggers. Verify the deployed revision and affected journey with a safe check.
Report build, deployment, publication and live verification separately when
they differ. A health check alone proves only availability.

## Handoff

Mark each criterion passed, failed, unverified or inapplicable. Attach reproducible
evidence, UI screenshots, benchmark conditions and migration recovery steps as
applicable. Report only tested workloads. If blocked, finish independent checks
and explain the gap. Exclude secrets, identifiers and private logs. Block release
on broken critical paths, unauthorized actions or data loss.

For production, name the owner, alert destination, first mitigation, restore
method and rollback threshold. Validate startup configuration. Promote one
immutable build. Use least privilege and isolate persistent data. Test restore,
graceful shutdown and version skew in isolation.
