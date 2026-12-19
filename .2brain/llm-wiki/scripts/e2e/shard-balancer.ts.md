---
source: scripts/e2e/shard-balancer.ts
source_sha256: 94af62d6d2ced190a82c970b03bf4424e42cf5861d31f18029863e8783cdf7ae
context_sha256: 4c36528be070c81dcb66609bdbd31e0e4c3e92fdf1c45b2583f4bf21fd75df70
generated_at: 2026-12-19T10:52:03.154455+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/shard-balancer.ts

## Purpose
The pure, unit-testable half of `run-shards.ts`. It holds the measured per-spec duration table and the LPT (longest-processing-time) bin-packing that assigns e2e spec files to shards. It was split out so the balancing logic can be tested directly, separate from the process orchestration in `run-shards.ts`.

## Key elements
- `Spec` — interface for a spec file as built from the glob: `{ file, key }`.
- `WeightedSpec` — interface for a spec with its resolved `weight`.
- `Shard` — interface for one shard's assignment: `files` and summed `load`.
- `SECONDS` — exported table of measured seconds per spec key (uploads, profile, auth, a11y, resilience, locale, registration, `password-reset`). It comes from the 2026-08-14 `npm run test:e2e` run, which took 12m54s in total.
- `weighSpecs(specs, durations)` — looks up each spec's weight by `key` in `durations`. A key that isn't in `durations` gets the mean of the known durations. It returns the specs sorted heaviest first.
- `balanceShards(weighted, shardCount)` — creates `shardCount` empty shards. It walks the specs in the order given and adds each one to the shard with the least load so far. It returns one `Shard` per shard, in order.

## Relationships
- `scripts/e2e/run-shards.ts` — the consumer. It builds the `Spec` list from the glob, and the file's own comments say it sorts and packs with these functions.
- `tests/unit/scripts/e2e/shard-balancer.spec.ts` — the unit tests for this module.
- `scripts/e2e/live-shard.ts`, `scripts/e2e/spec-durations.ts`, `tests/unit/scripts/e2e/spec-durations.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbors. This file's content doesn't show how they interact with it.

## Notes
- `balanceShards` doesn't sort. It assumes its input is already sorted heaviest first (for example by `weighSpecs`), and LPT only packs well on sorted input.
- If `shardCount` is higher than the number of specs, the extra shards are left empty and no error is thrown.
- The durations only need to be roughly right. Refresh `SECONDS` from a run's summary table when the balance drifts.
- If `durations` is empty, `weighSpecs` computes the mean as 0/0, which is `NaN`. The code doesn't guard against this.
- In `balanceShards`, ties go to the earliest shard, because the comparison is a strict `<`.
- The header comment cites `scripts/mutation/baseline.ts` as the model for this "pure logic split out" structure. That file isn't a graph neighbor.
