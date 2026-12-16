# Measure speed, cost and stability

Define a [service objective](https://sre.google/workbook/implementing-slos/) around a
completed user journey. Set the target, evaluation window, workload and acceptable
failure policy before tuning. Separate interactive, batch and streaming operations.

## Establish a fair baseline

1. Fix hardware, dataset, build type, client and network profile. Record versions,
   traffic mix, cache state and concurrency. Keep staging isolated. Use synthetic
   data and cap paid dependencies.
2. Warm up separately. Run steady traffic, a burst, prolonged load and recovery
   where relevant. Measure achieved request rate, dropped work and timeouts.
   Use an arrival-rate workload for independent arrivals so a slow service
   cannot silently reduce the offered load.
3. Record success rate, correct responses, latency distribution, error classes,
   memory, CPU, pool waits, queue age and cost per success. Include request count
   and run duration. Separate successful latency from failed attempts. Avoid
   averaging percentiles. Repeat runs and report variation.
4. Correlate traces with resource saturation. Change one dominant factor and rerun
   the same case. Report the last sustainable workload and first failed objective.

## Investigate the symptom

| Symptom | Check first | Verify after changing it |
| --- | --- | --- |
| Rising p99 with spare CPU | Query plans, pool waits, locks, upstream timing | Tail latency, lock time and DB headroom |
| Event loop stalls | Blocking calls, serialization, unbounded fan-out | Loop delay, throughput and cancellation |
| Memory grows over time | Queued tasks, retained audio, caches, listeners | Post-drain memory and repeated sessions |
| Slow mobile first use | Critical requests, JS parse time, model download | Cold start on a low-end device |
| High inference cost | Prompt size, retrieval noise, retries, GPU utilization | Cost per accepted answer and task accuracy |

Estimate average in-flight work from achieved throughput × mean elapsed seconds
under steady load. Size each downstream dependency against its own limits and
observed waits. Include startup overlap, cache misses and worker restarts.
Prefer bounded admission and graceful fallback over an unbounded queue.

## Acceptance record

Write workload, duration, sample count, baseline, target, measured result,
bottleneck, remaining margin and rollback trigger. Reject an optimization that
breaks correctness, tenant isolation or recovery. Monitor
[latency, traffic, errors and saturation](https://sre.google/sre-book/monitoring-distributed-systems/)
after rollout with actionable alerts. Keep simulated data labelled.
