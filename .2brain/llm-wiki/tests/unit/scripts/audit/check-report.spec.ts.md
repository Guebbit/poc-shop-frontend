---
source: tests/unit/scripts/audit/check-report.spec.ts
source_sha256: 46eaf196048f70070132d781b8513bacfde3c430645028eb7a903953515c6b85
context_sha256: 23b88d9f9b6bf4c370344add102474d88618b1fbc733169e08e92057f531a75f
generated_at: 2026-12-19T12:26:14.385446+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/check-report.spec.ts

## Purpose
Vitest unit tests for `checkReport`, the audit script that validates a design-manual findings report. The core idea, per the file header, is that an invented citation is caught rather than trusted. The tests check that tile paths, source `file:line` citations, checklist items, severities and fixes are all verified against real sources.

## Key elements
- **`sources` fixture** (a `CitationSources`): has two fake manifest tile paths, a valid one and one that is listed in the manifest but reported as missing on disk. Its `fileExists` returns false only for the missing tile. Its `lineCount` gives one fake source file 120 lines and everything else `undefined`.
- **`HEADER`**: the findings table header with columns `id | item | screen | tile | source file:line | severity | verdict | finding | fix`.
- **`table(over)`**: builds a one-row findings table. Every cell is valid by default, and `over` can replace `tile`, `source`, `item`, `severity` or `fix`.
- **`describe('checkReport')` cases**:
  - A valid row returns `{ checked: 1, failures: [] }`.
  - A tile missing from the manifest fails with "is not in the manifest".
  - A tile that is in the manifest but missing on disk fails with "is in the manifest but not on disk".
  - A source line past EOF fails, and the reason mentions "120 lines".
  - A nonexistent source file fails with "does not exist".
  - A line range inside the file passes, and one running past the end fails.
  - A citation that isn't `file:line` fails on the `source` column.
  - Checklist items: `D18` fails and `D17` is accepted. A reviewer-added item like `+ Skeleton shape — NN/g heuristic 1` is accepted only if it names an anchor, so `+ Skeleton shape` fails on `item`.
  - Severity `S4` and an empty fix (`' — '`) yield failures on the `severity` and `fix` columns, in that order.
  - Paths wrapped in backticks are unwrapped before checking.
  - Prose and non-findings tables are ignored.
  - A report whose only table lacks tile and severity columns fails with row `table`, column `table`, reason "no findings table with tile and severity columns".
  - A report with no findings passes with `checked: 0`.
  - Every row is checked: a two-row table with a bad second row reports `checked: 2` and a failure for `F2` on `tile`.

## Relationships
Tests `checkReport` and the `CitationSources` type from `scripts/audit/design-manual/scripts/check-report.ts`, imported by relative path. The test injects fake `manifestTiles`, `fileExists` and `lineCount` instead of touching the real filesystem or manifest.

## Notes
- Failures are objects shaped `{ row, column, reason }`. Most tests assert on `column`, and a few on the exact `reason` string.
- `checked` counts findings rows only, not other tables or prose.
- All file paths in the fixtures are invented placeholders and are not real repository files.
