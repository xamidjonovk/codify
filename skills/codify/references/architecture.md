# From a brief to a product boundary

Build a compact decision record for uncertain or expensive choices. Use the
project's existing notes or the conversation. A small fix only needs the relevant
decision and regression case.

## Frame one complete journey

- For a new venture, pick the business question that changes what to build first.
  How will people discover it, get value, return or pay? Choose one observable
  signal, such as a second paid booking. Separate assumptions from measured demand.
  Compare reuse, buying and building by setup time, running cost and maintenance.
- Who needs the result? Which step proves they obtained it? Include cancellation,
  retry, support and deletion when they affect the result.
- Define invariants in observable terms. Example: concurrent submissions for the
  final seat create one reservation, one charge and one notification intent.
  Pick a primary success metric and a failure that must block rollout.
- Estimate traffic, devices, regions, data sensitivity, recovery needs and budget
  where they affect design. Label unknowns. Pick reversible defaults for low-risk gaps.
- For a new product, order slices by dependency and uncertainty. Cover first use,
  ordinary use, a recoverable failure and operations. Give each slice a check.
  Prototype a risky dependency with synthetic data before committing to it.

## Map one request

Trace client → authorization → use case → data owner → external effect → user-visible
result. Mark trust boundaries, transaction scope, asynchronous handoffs, timeouts,
failure owner and the source of truth. For each critical write ask what the user sees
if the client loses the response after commit.

When integrating a module, reuse host identity, roles, data owners and services.
Compare latency and errors under identical load before and after. Disable it in
staging and verify the original flow still works.

Prefer one deployable service with typed module boundaries and one owner per
invariant. Split only when scaling, isolation or release needs justify the cost.

## Price the design

Estimate successful operations per month, peak-to-average ratio and cost per
successful outcome. Include failed attempts, storage growth, egress, background
jobs, model usage, backups and idle capacity. Separate fixed costs from per-request
costs. Check one peak scenario and one dependency outage. If the system exceeds
budget, measure the dominant cost before introducing caches or changing models.

Record consequential choices, alternatives, evidence, risks and rollback triggers.
