# FastAPI and PostgreSQL

## Bound concurrency

Keep blocking calls off the [FastAPI](https://fastapi.tiangolo.com/async/) event loop.
Use a bounded thread pool for synchronous I/O and workers for compute-heavy tasks.
Manage HTTP clients through lifespan. Give each concurrent task its own
[AsyncSession](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html).
Propagate deadlines and cancellation, then drain resources on shutdown.

## Protect invariants

Use PostgreSQL as the system of record. Enforce keys, uniqueness, required values
and checks in the schema. Store money with exact units and currency. Test local
date boundaries and time zones. Include the tenant in relationships where needed.
For [row security](https://www.postgresql.org/docs/current/ddl-rowsecurity.html),
test the actual service role and alternate tenants on a reused connection.

For inventory, seats and balances, use a conditional atomic update, constraint
or appropriate lock. Bind idempotency keys to principal, operation and payload.
Replay the original result on identical retries and reject mismatched payloads.
Finish transactions before external I/O. For reliable delivery, use a transactional
outbox and idempotent consumer. Reconcile uncertain external outcomes before retries.

## Size and measure

Sum replicas × workers × (pool size + maximum overflow) across all processes.
Include rolling deploy overlap, jobs, migrations, administration and reserve in the
[connection budget](https://www.postgresql.org/docs/current/runtime-config-connection.html).
Calculate client and server capacity separately for poolers. Keep pool waits,
statement_timeout and lock_timeout within the request deadline.

Use applicable [PostgreSQL guidance](https://github.com/supabase/agent-skills/tree/main/skills/supabase-postgres-best-practices).
Find hot paths with pg_stat_statements. Inspect EXPLAIN (ANALYZE, BUFFERS) on
representative, disposable staging data since it executes the query. Check N+1
access, lock waits, result sizes and index write cost. Give cursors a unique tie-breaker.

## Evolve safely

Expand compatibly, backfill in resumable batches, verify, switch reads, then retire
old columns after old clients stop using them. Restore backups and test
[point-in-time recovery](https://www.postgresql.org/docs/current/continuous-archiving.html)
in isolation. Compare actual data loss and recovery time against RPO and RTO.
