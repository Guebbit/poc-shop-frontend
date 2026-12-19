---
source: scripts/e2e/live-shard.ts
source_sha256: 8adce9c1999773b81d6c2749ee74d9b7d4e480524838741e328a873112625608
context_sha256: a5adee641a3085d9213fc5e427c5f9657bbdda683acc70e739294c2223a42848
generated_at: 2026-12-19T10:50:59.579333+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/live-shard.ts

## Purpose
Decides which spec files each CI matrix job runs in the nightly live E2E run. Live shards can't share a database, so each job has its own services and runs its slice sequentially. This file only computes the slices. It reuses the demo shards' balancing (`shard-balancer.ts`) so slices finish at about the same time.

## Key elements
- `liveShardSlices(files, durations, total)`: returns every slice (a sorted list of spec paths per slice) from one set of inputs. It's deterministic, so every matrix job computes the same partition and the slices cover the suite exactly once. Specs are sorted, weighed with `weighSpecs`, then split with `balanceShards`. Trailing slices are empty when `total` exceeds the spec count. It throws `RangeError` if `total` isn't a positive integer.
- `liveShardFiles(files, durations, index, total)`: returns the sorted spec paths for the 1-based slice `index` of `total`. It throws `RangeError` if `index` or `total` is not an integer, `index < 1`, or `index > total`.
- `SliceRequest`: the type `{ kind: 'antibot' } | { kind: 'slice'; index; total }`.
- `parseSliceRequest(value)`: parses the `E2E_SLICE` env value.
  - Unset or blank returns `undefined`, meaning no slicing (the local all-slices run).
  - `antibot` returns the antibot request.
  - `<index>/<total>` returns a slice request.
  - Anything else, or an index outside `1..total`, throws `RangeError`.

## Relationships
- Imports `balanceShards` and `weighSpecs` from `scripts/e2e/shard-balancer.ts`.
- `scripts/e2e/print-live-shard.ts` and `scripts/e2e/run-shards.ts` are graph neighbors, presumably the consumers of these exports. Their code isn't shown here.
- Covered by `tests/unit/scripts/e2e/live-shard.spec.ts`.
- `tests/cross-cutting/module-map.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are also linked in the graph. No interaction with them is visible in this file.

## Notes
- If no spec has a measured duration, every spec is given weight 1. Otherwise, specs missing from `durations` are weighed at the mean.
- Callers that need several slices should take them from a single `liveShardSlices` call. A `durations` file that grows between two calls could otherwise make the partitions disagree.
- Input `files` are not mutated. They are copied with `toSorted()`, and the output slices are sorted too.
