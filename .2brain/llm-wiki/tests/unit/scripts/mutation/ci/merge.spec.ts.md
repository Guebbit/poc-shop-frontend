---
source: tests/unit/scripts/mutation/ci/merge.spec.ts
source_sha256: d18cbfff789234d643e48e55003df6c088623a9d471e27250c0693a1b829e59c
context_sha256: 8255f9b4f7a719194d24622f6f0da1fc46733ff254c3f06dfc02dd37cd1ef45f
generated_at: 2026-12-19T12:30:20.669352+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/ci/merge.spec.ts

## Purpose
Unit tests for `scripts/mutation/ci/merge.ts`, which folds the shard reports of a GitHub mutation-testing sweep into one Stryker report. The tests use small hand-built Stryker reports shaped like real ones. In a sliced file's report, every mutant is present, and the mutants outside the slice carry the slice ignorer's reason.

## Key elements
- **Fixture helpers**
  - `FILE` is a placeholder fixture path used by every report below.
  - `SCOPE` is that file as a 40-line `ScopeFile`.
  - `slice(from, to)` builds a sliced `Unit`.
  - `shard(name, ...units)` builds a `CiShard`.
  - `mutant(id, line, status, coveredBy)` builds a mutant. When its status is `Ignored`, it carries `SLICE_IGNORE_REASON`.
  - `report(mutants, tests)` builds a `StrykerReport` with one test file.
  - `halves()` returns two `ShardReport`s, split at line 20. Both number their tests `'0'`, but the tests are different.
  - `reportOf(files, tests)`, `mutantsOf` and `testName` are helpers for the overlay and carry-over tests.
- **`incompleteFiles`**
  - A file counts as covered by its whole unit, or by slices in any order.
  - A file is flagged if a gap is left, or if no finished shard touched it.
- **`mergeReports`**
  - Takes each mutant from the slice that ran it, once.
  - Keeps the first result when an edge node was run by both neighbouring slices.
  - Re-keys test ids that two reports numbered the same.
  - Leaves out files that are only partly finished, or whose mutants every slice skipped, and lists them in `incomplete`.
  - Drops the first shard's `config`.
- **`overlayReport`**
  - Takes the files that the partial run measured from the partial run, and all other files from the whole report.
  - Keeps each mutant pointing at its own test when both reports used test id `0`.
  - Gives every mutant a distinct id.
- **`carryOver`**
  - Keeps previous-report files that are in scope and not covered by a finished shard.
  - Drops covered files and files that left the scope.
  - Keeps an incomplete file with its last result.
  - Layered under shard results with `overlayReport`, it yields a whole report.
- **`renderHtml`**
  - Swaps the report into Stryker's HTML template at the `app.report = …` line, escaping `</script>` as `"<"+"/script>"`.
  - Throws an error mentioning `app.report` when the template doesn't match.
- **`tally` and `formatSummary`**
  - `tally` scores Timeout as killed and leaves Ignored out. The fixture of 1 Killed, 1 Timeout, 1 Survived and 1 NoCoverage scores 50.
  - `formatSummary` lists the unmeasured files and says "No finished shard produced a score" when none finished.

## Relationships
- Tests `scripts/mutation/ci/merge.ts`, which supplies `carryOver`, `formatSummary`, `incompleteFiles`, `mergeReports`, `overlayReport`, `renderHtml`, `tally` and the `ShardReport` and `StrykerReport` types.
- Imports `SLICE_IGNORE_REASON` from `scripts/mutation/ci/slice-ignorer.ts` to mark slice-ignored mutants the way the real ignorer does.
- Imports the `CiShard`, `ScopeFile` and `Unit` types from `scripts/mutation/ci/waves.ts`. The sibling `waves.spec.ts` tests that module.

## Notes
- The tests use the in-memory shapes that the real report formats are expected to have, not real Stryker output.
- The `renderHtml` test expects the report to be written in the same escaped form Stryker uses.
