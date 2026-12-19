---
source: tests/unit/scripts/e2e/live-shard.spec.ts
generated_at: 2026-12-19T12:28:14.406878+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/live-shard.spec.ts

## Purpose
Vitest spec for the nightly live-suite sharding logic. It checks that the slices together cover the whole Cypress suite exactly once and that invalid slice requests are rejected. It also runs the real `print-live-shard.ts` entry point to confirm the output against the actual spec files on disk.

## Key elements
- **`FILES` / `DURATIONS`**: fixtures of five fake spec files (the first is `a.cy.ts`, the last `e.cy.ts`) with measured durations, heaviest first.
- **`liveShardFiles` tests**:
  - Every spec lands in exactly one slice.
  - The two heaviest specs go to different slices.
  - The partition is the same whatever order the input is in.
  - With no recorded durations, 5 files in 2 slices split 3/2.
  - Slice indexes 0, 4 and 1.5 of 3, and total 0, throw `RangeError`.
- **`liveShardSlices` tests**:
  - Its result equals calling `liveShardFiles` for each index 1..N.
  - A slice count of 0 or 2.5 throws `RangeError`.
- **`parseSliceRequest` tests**:
  - `undefined`, `''` and whitespace-only input mean "no slicing" (returns `undefined`).
  - `'antibot'` returns `{ kind: 'antibot' }`.
  - `' 3/5 '` returns `{ kind: 'slice', index: 3, total: 5 }`.
  - Bad inputs throw `RangeError`: `0/5`, `6/5`, `1/0`, `2`, `a/b`, `1/2/3`, `-1/5` and `Antibot`.
- **Entry-point test**: for each mode in `SESSION_MODES`, it spawns the repo's local `tsx` binary on the `print-live-shard.ts` script with arguments `all 8` and `E2E_SESSION_MODE` set. It expects exit status 0, 8 output lines (one slice per line, files comma-separated), and a sorted union equal to the files matched by `FUNCTIONAL_SPEC_GLOBS`.

## Relationships
- `scripts/e2e/live-shard.ts`: the module under test. It provides `liveShardFiles`, `liveShardSlices` and `parseSliceRequest`.
- `scripts/e2e/cypress-spec-globs.ts`: provides `FUNCTIONAL_SPEC_GLOBS`, which the entry-point test globs to get the expected set of spec files.
- `scripts/e2e/spec-durations.ts`: provides `SESSION_MODES`, which parametrizes the entry-point test.

## Notes
- The entry-point test needs `tsx` installed locally in the repo. It also uses the real filesystem, so it fails if any spec is missing from or duplicated across the printed slices.
- Paths from the glob are normalized to forward slashes before comparison.
