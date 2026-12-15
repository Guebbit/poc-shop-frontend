---
source: tests/unit/scripts/e2e/live-shard.spec.ts
generated_at: 2026-12-14T14:59:58.210126+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/live-shard.spec.ts

## Purpose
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
