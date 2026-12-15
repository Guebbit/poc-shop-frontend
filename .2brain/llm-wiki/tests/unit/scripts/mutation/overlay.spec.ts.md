---
source: tests/unit/scripts/mutation/overlay.spec.ts
source_sha256: d97f80b6e141f83111365f914061fd00a8400c0a2803ca68d24252264536493e
context_sha256: e4c404172e0da1cb1ed1ee4dbcfc0ba30706572c78b604d5263e9661f433160f
generated_at: 2026-12-14T15:05:56.774000+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/overlay.spec.ts

## Purpose
Vitest unit tests for `scripts/mutation/overlay.ts`, which lays a partial Stryker mutation run over the whole report on disk. The tests use small hand-built Stryker reports that mimic the real report shape.

## Key elements
- `TEST_FILE` — a constant naming the single test file path that holds the tests of every fixture report.
- `mutant(id, status, coveredBy)` — builds a `ConditionalExpression` mutant with a fixed location.
- `reportOf(files, tests)` — builds a `StrykerReport` (schema `1.0`) from `[file, mutants]` pairs and `[id, name]` tests.
- `mutantsOf(merged, file)` — returns the mutants of one file in the merged report.
- `testName(merged, id)` — resolves a test id to its name in the merged report.
- `describe('overlayReport')` tests:
  - Files the partial run measured come from the partial report. All other files come from the whole report.
  - A mutant keeps pointing at its own test when both reports used test id `0`.
  - Mutant ids are unique after the merge, although both reports numbered from `0`.
- `describe('renderHtml')` tests:
  - The report is swapped into the `app.report = ...` line of Stryker's HTML template. It is escaped so `</script>` becomes `<"+"/script>`, and the old report is removed.
  - It throws an error matching `/app\.report/` when the template has no such line, which would mean a Stryker upgrade changed the page.

## Relationships
- Imports `overlayReport`, `renderHtml` and the `StrykerReport` type from `scripts/mutation/overlay.ts`, the only module under test.
- `src/modules/shop-tasks/tests/notices.spec.ts` is a graph neighbor. The file content shows no direct interaction with it.

## Notes
- The tests rely on id collisions: both reports deliberately start mutant and test ids at `0`. They check that the merge remaps ids rather than trusting them.
- The `renderHtml` template is a minimal three-line `<script>` snippet, and the expected output keeps its 6-space indentation.
