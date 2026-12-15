---
source: scripts/e2e/shard-balancer.ts
source_sha256: 94af62d6d2ced190a82c970b03bf4424e42cf5861d31f18029863e8783cdf7ae
context_sha256: 00e90b18b5a8bffc6e12292954db5fa51baa5718425e34c4b3fcaf1bae6eae77
generated_at: 2026-12-14T09:38:01.304601+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/shard-balancer.ts

## Purpose
The pure, unit-testable half of `run-shards.ts`: it holds the table of measured per-spec durations and the LPT (longest-processing-time) bin-packing that assigns spec files to shards. It was split out so the balancing logic can be tested directly, separate from process orchestration.

## Key elements
- `Spec` — `{ file, key }`, a spec file as built from the glob in `run-shards.ts`.
- `WeightedSpec` — `{ file, weight }`, a spec with its resolved weight.
- `Shard` — `{ files, load }`, one shard's assigned files and their summed weight.
- `SECONDS` — measured seconds per spec key (`uploads`, `profile`, `auth`, `a11y`, `resilience`, `locale`, `registration`, `password-reset`), taken from the 2026-08-14 `npm run test:e2e` run (12m54s total).
- `weighSpecs(specs, durations)` — looks up each spec's weight in `durations`. A key that is missing gets the mean of the known durations. Returns the specs sorted heaviest first.
- `balanceShards(weighted, shardCount)` — LPT packing. It creates `shardCount` empty shards and puts each spec, in the given order, on the shard with the lowest current load. Ties go to the earliest shard. It returns the shards in order.

## Relationships
- `run-shards.ts` builds the `Spec` list, and its description in this file's header says it sorts and packs them. It is the consumer of `SECONDS`, `weighSpecs` and `balanceShards`.
- `tests/unit/scripts/e2e/shard-balancer.spec.ts` unit-tests this file's logic.
- `live-shard.ts` and `spec-durations.ts` are dependency-graph neighbors. This file's content shows no direct interaction with them. `spec-durations.spec.ts` is likewise only a graph neighbor.

## Notes
- The durations only need to be roughly right, because LPT tolerates error. Refresh `SECONDS` from a run's summary table when the balance drifts.
- `balanceShards` expects its input already sorted heaviest first (`weighSpecs` does this) and does not sort it itself.
- A `shardCount` larger than the number of specs leaves the extra shards empty and does not throw.
- The mean fallback is computed from `durations`, so an empty `durations` map gives `NaN` (0 / 0) for the mean.
- `toSorted` is used, so the input array is not mutated.
