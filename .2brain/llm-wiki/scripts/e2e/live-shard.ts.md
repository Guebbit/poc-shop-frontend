---
source: scripts/e2e/live-shard.ts
source_sha256: 8adce9c1999773b81d6c2749ee74d9b7d4e480524838741e328a873112625608
<<<<<<< HEAD
context_sha256: 35efb2ec6650607df0a31761f2935e7eb79aeb84d8d5f7107c71d2f541aa361b
generated_at: 2026-12-14T09:36:23.526600+00:00
=======
context_sha256: a5adee641a3085d9213fc5e427c5f9657bbdda683acc70e739294c2223a42848
generated_at: 2026-12-19T06:02:15.256054+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/live-shard.ts

## Purpose
<<<<<<< HEAD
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
=======
Decides which spec files each CI matrix job runs in the nightly live E2E run. Live shards can't share a database, so each job has its own services and runs its slice sequentially. This file only computes the slices. It balances them with the same logic as the demo shards (`shard-balancer.ts`) so the slices finish at about the same time.

## Key elements
- `liveShardSlices(files, durations, total)`: returns every slice (one sorted list of spec paths per slice) from a single set of inputs.
  - It is deterministic, so every matrix job computes the same partition and the slices cover the suite exactly once.
  - It sorts the files, weighs them with `weighSpecs`, and partitions them with `balanceShards`.
  - A spec missing from `durations` is weighed at the mean.
  - If no spec has a known duration, every spec gets weight 1.
  - Trailing slices are empty when `total` exceeds the spec count.
  - It throws `RangeError` if `total` is not a positive integer.
- `liveShardFiles(files, durations, index, total)`: returns the sorted spec paths for one 1-based slice `index` of `total`. It calls `liveShardSlices` and picks the slice. It throws `RangeError` if `index` or `total` is not an integer, or if `index` is outside `1..total`.
- `SliceRequest`: a type that is either `{ kind: 'antibot' }` or `{ kind: 'slice'; index; total }`.
- `parseSliceRequest(value)`: parses the `E2E_SLICE` env value.
  - `antibot` gives the antibot request.
  - `<index>/<total>` gives a slice request.
  - Unset or blank gives `undefined`, meaning no slicing (the local all-slices run).
  - Any other value, or an index outside `1..total`, throws `RangeError`.

## Relationships
- Imports `balanceShards` and `weighSpecs` from `scripts/e2e/shard-balancer.ts`, which is shared with the demo shards.
- Its neighbors `scripts/e2e/print-live-shard.ts` and `scripts/e2e/run-shards.ts` are linked to it in the dependency graph. The file itself doesn't show how they use it. The `SliceRequest` and `E2E_SLICE` docs describe the sharded runner as the consumer of the env value.
- `tests/unit/scripts/e2e/live-shard.spec.ts` is its unit test. `tests/cross-cutting/module-map.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are also linked to it in the graph, but the file doesn't show how.

## Notes
- Callers that need several slices should take them from one `liveShardSlices` call. A `durations` file that grows between two calls could otherwise make the partitions disagree.
- `files` should be repo-relative posix paths. They are also the keys looked up in `durations`.
- `parseSliceRequest` accepts only digit strings. For an input like `0/3` or `4/3`, the `RangeError` message names `E2E_SLICE`.
>>>>>>> core
