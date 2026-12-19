---
source: scripts/mutation/ci/merge.ts
source_sha256: 697d302a59ae949864db81906278168e1ad816fab87a3e76a94156bfb88c7f36
context_sha256: 89cc008569e70f11b71c4d87ecdafdda3f7c995f57f6734ecf54db94f9d47387
generated_at: 2026-12-19T10:55:22.671144+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/ci/merge.ts

## Purpose
Folds the per-shard Stryker JSON reports from a GitHub mutation-testing sweep into one report. That gives one HTML page, one merged mutation report JSON for the ratchet, and one run-page summary. It also overlays a local partial run onto a whole report, and trims the previous report so a sweep can lay its shards over it.

## Key elements
- `StrykerReport`, `ShardReport`, `MergeResult`: types for the subset of Stryker's report schema this file reads and writes. A `ShardReport` pairs a `CiShard` plan entry with its report. A `MergeResult` holds the merged report and the `incomplete` file list.
- `incompleteFiles(scope, finished)`: returns the scope files whose physical lines are not fully covered by the finished shards' unit spans. It works from line ranges, not report contents, because Stryker omits files that have no mutants.
- `mergeReports(finished, scope)`: the main merge.
  - It de-duplicates mutants per file by a key of mutator, replacement and location.
  - A mutant takes the result of the first report that actually ran it. Mutants marked `Ignored` with `SLICE_IGNORE_REASON` are treated as skipped.
  - It renumbers mutant ids and remaps `coveredBy` and `killedBy`.
  - It leaves incomplete files out of the output.
  - Top-level fields come from the first report, minus `config`.
- `overlayReport(whole, partial)`: files the partial run measured replace those in the whole report, and all other files are kept. Ids are renumbered. The partial run's tests come first, so its entries win. The doc comment says this is what `npm run mutation` does after a diff run.
- `carryOver(previous, mutable, covered)`: keeps only files that are still in scope and were not fully covered by a finished shard. It drops files that were covered and files that left the scope.
- Internal helpers:
  - `mutantKey` and `skippedBySlice` identify and classify mutants.
  - `mergeTests` re-keys tests by file, name and start line, and returns a `remap` function from per-report test ids to merged ids.
  - `collectMutants` and `record` gather per-file `ran` and `seen` mutant sets.

## Relationships
- `./slice-ignorer`: supplies `SLICE_IGNORE_REASON`, which marks mutants a slice skipped.
- `./waves`: supplies the `CiShard` and `ScopeFile` types and `spanOf`, which is used to compute line coverage.
- Tests: `tests/unit/scripts/mutation/ci/merge.spec.ts` covers this file, and `waves.spec.ts` covers the shard planning it depends on.
- The file's own text names `cli.ts`, `run-tests.ts` and `waves.ts` as part of this pipeline. The visible content shows no direct calls to or from the other neighbours.

## Notes
- Incomplete files are omitted rather than given a partial score, so the ratchet records nothing for them.
- If any mutant key was seen but never run (`ran.size < seen.size`), the file is also marked incomplete.
- `finished` must be in a stable order. For a node on a slice edge, which both neighbouring slices ran, the first report wins.
- Test ids are numbered per Stryker report, so they are re-keyed by `file|name|line`. An id missing from the map is left as it was.
- The file also contains code for building Stryker's HTML page with the merged report embedded. That part is past the visible portion of the file.
