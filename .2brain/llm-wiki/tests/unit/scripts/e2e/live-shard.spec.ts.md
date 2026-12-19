---
source: tests/unit/scripts/e2e/live-shard.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:59:58.210126+00:00
=======
source_sha256: fec3a847b4d5170ac9143b893b6c2d9fad389f230d168eea89c5075af4b0c1c5
context_sha256: bd0795056faa044434d8a2315154767f4ec91478a346b6d7e426b98bde05b557
generated_at: 2026-12-19T06:43:51.982173+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/live-shard.spec.ts

## Purpose
<<<<<<< HEAD
Vitest spec for the nightly "live" Cypress split. It checks that the slices together cover the whole suite exactly once, that the partition is deterministic and balanced by duration, and that invalid slice requests are refused. It also runs the real `print-live-shard.ts` entry point and checks its output against the specs on disk.

## Key elements
- **`FILES` / `DURATIONS`**: Five fake spec names (the first is `a`, the last is `e`, each with a `.cy.ts` suffix) with durations 100, 60, 50, 10 and 5, used as fixtures.
- **`liveShardFiles` tests**:
  - Every spec lands in exactly one slice.
  - The two heaviest specs (`a` and `b`) go into different slices.
  - Reversing the input order gives the same partition.
  - With no recorded durations, 5 files split 3/2 across 2 slices.
  - Slice indexes and totals that are 0, out of range, non-integer or zero throw `RangeError`.
- **`liveShardSlices` tests**:
  - It equals calling `liveShardFiles` for each index in turn.
  - A slice count that is zero or non-integer throws `RangeError`.
- **`parseSliceRequest` tests**:
  - `undefined`, `''` and whitespace-only input return `undefined`, meaning no slicing.
  - `'antibot'` returns `{ kind: 'antibot' }`.
  - `' 3/5 '` returns `{ kind: 'slice', index: 3, total: 5 }`.
  - Malformed or out-of-range values throw `RangeError`: `0/5`, `6/5`, `1/0`, `2`, `a/b`, `1/2/3`, `-1/5`, `Antibot`.
- **Entry-point test**: For each mode in `SESSION_MODES`, it spawns the locally installed `tsx` binary on the `print-live-shard.ts` script with arguments `all 8` and `E2E_SESSION_MODE` set. It expects exit status 0, 8 output lines (comma-separated files), and the union of printed files to equal the files found by globbing `FUNCTIONAL_SPEC_GLOBS`.

## Relationships
- `scripts/e2e/live-shard.ts`: Supplies `liveShardFiles`, `liveShardSlices` and `parseSliceRequest`, which are the units under test. The `print-live-shard.ts` script run by the entry-point test is a separate file, not a listed neighbor.
- `scripts/e2e/cypress-spec-globs.ts`: `FUNCTIONAL_SPEC_GLOBS` is globbed to get the ground-truth list of specs for the coverage check.
- `scripts/e2e/spec-durations.ts`: `SESSION_MODES` parameterizes the entry-point test.

## Notes
- The entry-point test depends on the `tsx` binary being installed locally and on the repo root, resolved relative to this file (four directories up).
- Glob results are normalized to `/` separators before comparison.
=======
Vitest unit tests for the nightly live E2E split. They check that the slices together cover the whole suite exactly once, that duration-based balancing works, and that invalid slice requests are refused. A final test runs the real entry point end to end.

## Key elements
- **`liveShardFiles` tests**:
  - Every spec lands in exactly one slice (3 slices over 5 fixture files).
  - The two heaviest fixture specs go to different slices when the suite is split in two.
  - The partition does not depend on input order.
  - A suite with no recorded durations still splits (3 and 2 files across 2 slices).
  - Slice index 0, an index above the total, a non-integer index, and a total of 0 all throw `RangeError`.
- **`liveShardSlices` tests**:
  - Its result equals calling `liveShardFiles` once per slice index.
  - A slice count of 0 or 2.5 throws `RangeError`.
- **`parseSliceRequest` tests**:
  - `undefined`, an empty string, and whitespace-only input all mean "no slicing" (`undefined`).
  - `'antibot'` returns `{ kind: 'antibot' }`.
  - `' 3/5 '` returns `{ kind: 'slice', index: 3, total: 5 }`.
  - These inputs throw `RangeError`: `0/5`, `6/5`, `1/0`, `2`, `a/b`, `1/2/3`, `-1/5`, and `Antibot`.
- **Entry-point test**:
  - Runs once per `SESSION_MODES` entry.
  - It spawns the `tsx` binary on the `print-live-shard.ts` script with arguments `all 8`, and sets `E2E_SESSION_MODE` to the mode.
  - It expects exit status 0 and 8 output lines. The comma-separated files across those lines must equal the files found by `globSync(FUNCTIONAL_SPEC_GLOBS)`.
- **Fixtures**: `FILES` (five synthetic spec names) and `DURATIONS` (100, 60, 50, 10, 5).

## Relationships
- `scripts/e2e/live-shard.ts` provides `liveShardFiles`, `liveShardSlices`, and `parseSliceRequest`, which are the code under test.
- `scripts/e2e/cypress-spec-globs.ts` provides `FUNCTIONAL_SPEC_GLOBS`. The entry-point test globs it to get the set of specs that exist on disk.
- `scripts/e2e/spec-durations.ts` provides `SESSION_MODES`, which parameterizes the entry-point test.

## Notes
- The entry-point test needs the `tsx` binary installed under the repo's `node_modules`. It spawns a real subprocess, so it is slower than the pure-function tests.
- Glob results are normalized to `/` separators before comparison.
- The tests use `toSorted`/`toReversed`, so they need a Node version that supports them.
>>>>>>> core
