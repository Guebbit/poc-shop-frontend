---
source: scripts/e2e/live-shard.ts
source_sha256: 8adce9c1999773b81d6c2749ee74d9b7d4e480524838741e328a873112625608
context_sha256: 35efb2ec6650607df0a31761f2935e7eb79aeb84d8d5f7107c71d2f541aa361b
generated_at: 2026-12-14T09:36:23.526600+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/live-shard.ts

## Purpose
Decides which spec files each CI matrix job runs in the nightly live E2E run. Live shards can't share a database, so each job has its own services and runs its slice sequentially. This file only computes the slices, using the same balancing as the demo shards so slices finish at about the same time.

## Key elements
- `liveShardSlices(files, durations, total)`: Partitions all specs into `total` slices, each sorted. It sorts the input, weighs specs via `weighSpecs` (specs missing from `durations` are weighed at the mean), then calls `balanceShards`. If no spec has a known duration, every spec gets weight 1. It is deterministic for a given input. Trailing slices are empty when `total` exceeds the spec count. It throws `RangeError` if `total` isn't a positive integer.
- `liveShardFiles(files, durations, index, total)`: Returns the sorted specs for the 1-based slice `index` of `total`, taken from `liveShardSlices`. It throws `RangeError` if `index` or `total` is invalid or `index > total`.
- `SliceRequest`: Type, either `{ kind: 'antibot' }` or `{ kind: 'slice'; index; total }`.
- `parseSliceRequest(value)`: Parses the `E2E_SLICE` env value. Unset or blank returns `undefined` (the local all-slices run). `antibot` returns the antibot request. `<index>/<total>` returns a slice request. Anything else, or an index outside `1..total`, throws `RangeError`.

## Relationships
- Imports `balanceShards` and `weighSpecs` from `shard-balancer.ts`, so live slicing shares the demo shards' balancing.
- Neighbors `print-live-shard.ts` and `run-shards.ts` sit alongside it in the dependency graph. The `E2E_SLICE` doc comment says the value is passed to "the sharded runner", and `parseSliceRequest` serves that purpose.
- `tests/unit/scripts/e2e/live-shard.spec.ts` is the unit test for this file.
- `tests/cross-cutting/module-map.spec.ts` is also linked in the graph. The file itself shows no interaction with it.

## Notes
- Callers who want several slices should take them from a single `liveShardSlices` call. A `durations` file that grows between calls could otherwise make the partitions disagree.
- Every matrix job must compute the same partition from the same inputs, so the slices cover the suite exactly once.
- Inputs are repo-relative posix paths, and durations are keyed by those same paths.
