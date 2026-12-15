---
source: tests/unit/scripts/audit/check-report.spec.ts
generated_at: 2026-12-14T14:55:54.026418+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/check-report.spec.ts

## Purpose
Vitest unit tests for `checkReport`, the audit script that validates a reviewer's Markdown findings report. The core guarantee is that an invented citation (a fake tile, a nonexistent file or line, an out-of-checklist item) is caught rather than trusted.

## Key elements
- `sources: CitationSources` — a stub of the filesystem and manifest:
  - `manifestTiles` lists two fixture tile paths: a valid one (the `orders--list--phone--light-0.png` tile) and a `gone.png` tile.
  - `fileExists` returns false only for the `gone.png` tile.
  - `lineCount` returns 120 for one fixture source file (an `Orders.vue` view path) and `undefined` for any other file.
- `HEADER` — the nine-column findings table header: id, item, screen, tile, source file:line, severity, verdict, finding, fix.
- `table(over)` — builds a one-row findings table with every cell valid. `over` can replace `tile`, `source`, `item`, `severity` or `fix`.
- `describe('checkReport')` — cases covering:
  - **Valid row:** returns `{ checked: 1, failures: [] }`.
  - **Tile:** fails if the tile is not in the manifest, or is in the manifest but not on disk.
  - **Source citation:**
    - fails when the line is past the end of the file (the reason mentions `120 lines`);
    - fails when the file does not exist;
    - accepts a line range inside the file and fails one that runs past it;
    - fails a citation that is not `file:line`.
  - **Item:**
    - `D17` is accepted and `D18` is rejected;
    - a reviewer-added item like `+ Skeleton shape — NN/g heuristic 1` is accepted only if it names an anchor.
  - **Severity and fix:** `S4` and an empty fix (` — `) produce failures in the `severity` and `fix` columns, in that order.
  - **Backticks:** paths wrapped in backticks are read correctly.
  - **Other tables and prose:** these are ignored.
  - **No findings table:** a report whose only table lacks tile and severity columns yields a single failure `{ row: 'table', column: 'table', ... }`. A report with no table at all passes with `checked: 0`.
  - **Multiple rows:** every row is checked, not only the first.

Failures have the shape `{ row, column, reason }`.

## Relationships
- Tests `checkReport` and the `CitationSources` type from `scripts/audit/design-manual/scripts/check-report.ts`, imported by relative path. This is the only dependency, and the tests inject stub `sources` instead of touching the real filesystem or manifest.

## Notes
- Row ids (e.g. `F1`, `F2`) identify failures in the `row` field.
- The checklist range implied by the tests is `D1`–`D17`.
- Severity is limited to `S1`–`S3`.
- The tile and source paths in the fixtures are invented test data, not real repository files.
