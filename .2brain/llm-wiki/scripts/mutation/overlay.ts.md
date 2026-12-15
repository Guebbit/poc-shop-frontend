---
source: scripts/mutation/overlay.ts
source_sha256: 1798b7fae486c7e281569c0c840b65ec53bb4c85f8cf71df60e88e8ec847c4c8
context_sha256: 9ff7994698be984cff71da06be5f77a0baa769a7810fc1efb4028b356716d999
generated_at: 2026-12-14T09:46:22.923119+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/overlay.ts

## Purpose
Lays a partial Stryker run (`npm run test:mutation -- --mutate <file>`) over the full mutation report already on disk, so `reports/mutation/` keeps one report covering every file. Because Stryker numbers tests and mutants per report, ids from the two reports would collide, so this file renumbers them. It also renders the merged report into Stryker's own HTML page. The paired backend has the same overlay beside its sweep merge.

## Key elements
- `StrykerReport` (exported interface): the subset of Stryker's `mutation-testing-report-schema` that is read and written (`files`, optional `testFiles`). Unknown fields pass through.
- `mergeTests` (internal): re-keys the tests of all reports into one list per test file, keyed by `file|name|startLine`. It returns the merged `testFiles` and, for each report, a map from old test id to new test id. The first report to name a test keeps its entry.
- `overlayReport(whole, partial)`: returns the whole report with every file the partial run measured replaced by its new result. All other files keep the whole report's data. Mutant ids are reassigned sequentially from 0, and `coveredBy` and `killedBy` are remapped through the test id maps.
- `renderHtml(template, report)`: takes the `index.html` that the run just wrote and replaces its `app.report = …` line with the given report's JSON. This keeps the viewer identical to the version Stryker ships. It throws an `Error` if the template has no such line.

## Relationships
- `tests/unit/scripts/mutation/overlay.spec.ts` is the unit test for this module.
- `scripts/mutation/run-tests.ts` is a graph neighbor and is presumably the runner that uses these helpers. This file does not show how it is called.
- `tests/cross-cutting/module-map.spec.ts` and `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` are linked in the dependency graph, but nothing in this file shows how they interact with it.

## Notes
- `mergeTests` is called as `[partial, whole]`, so a test both reports know keeps the partial run's newer entry. Index 0 maps to the partial run and index 1 to the whole report when ids are remapped.
- Ids with no entry in the map are left unchanged (`?? id`).
- `renderHtml` escapes `<` in the JSON as `<"+"`, as Stryker does, so the JSON cannot close the surrounding `<script>` tag.
- The `app.report =` match is on the trimmed start of a line. A Stryker upgrade that changes this layout makes `renderHtml` throw.
