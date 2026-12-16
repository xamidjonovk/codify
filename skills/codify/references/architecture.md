# From a brief to a product boundary

Build a compact decision record for uncertain or expensive choices. Use the
project's existing notes or the conversation. A small fix only needs the relevant
decision and regression case.

## Frame one complete journey

- Who needs the result? Which step proves they obtained it? Include cancellation,
  retry, support and deletion when they affect the result.
- Define invariants in observable terms. Example: concurrent submissions for the
  final seat create one reservation, one charge and one notification intent.
  Pick a primary success metric and a failure that must block rollout.
- Establish expected traffic, simultaneous users, regions, supported devices,
  data sensitivity, retention, recovery goals, staffing and monthly spend.
  Label unknowns. Pick reversible defaults for low-risk gaps.
- For a new product, order slices by dependency and uncertainty. Cover first use,
  ordinary use, a recoverable failure and operations. Give each slice a check.
  Prototype a risky dependency with synthetic data before committing to it.

## Map one request

Trace client → authorization → use case → data owner → external effect → user-visible
result. Mark trust boundaries, transaction scope, asynchronous handoffs, timeouts,
failure owner and the source of truth. For each critical write ask what the user sees
if the client loses the response after commit.

Start with business modules in one deployable service. Keep each invariant under
one owner. Pass typed contracts across boundaries. Split a service only when
measured scaling, isolation or release needs outweigh additional network, consistency
and operating costs. Document rollback and the trigger for revisiting the choice.

## Price the design

Estimate successful operations per month, peak-to-average ratio and cost per
successful outcome. Include failed attempts, storage growth, egress, background
jobs, model usage, backups and idle capacity. Separate fixed costs from per-request
costs. Check one peak scenario and one dependency outage. If the system exceeds
budget, measure the dominant cost before introducing caches or changing models.

For a consequential choice, summarize the selected option, alternative considered,
evidence, remaining risk and reversal path. Keep the plan current as tests uncover
constraints.
