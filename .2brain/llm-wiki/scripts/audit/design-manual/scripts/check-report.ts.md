---
source: scripts/audit/design-manual/scripts/check-report.ts
source_sha256: b453d3b40675ae2e32a62d7881be2e81d599ba7bf3eb81eeb8abb9978a5768b9
context_sha256: 35293f525753d7bf74576d770e4cc2a6f88b4356da6a83b961a8e0c1bd408097
generated_at: 2026-12-14T09:27:49.189369+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/check-report.ts

## Purpose
The deterministic citation check of the design review. A design verdict has no oracle, but a citation does: the tile must exist and the cited line must exist. This module validates a markdown findings report against injected sources and returns the failures. It is pure (no I/O); `check.ts` is the CLI wrapper.

## Key elements
- `checkReport(markdown, sources)`: the main export. It scans the markdown line by line, finds findings tables, validates each data row, and returns a `CheckResult`.
- `CitationSources`: the lookup interface, with three members: `manifestTiles` (a set of repo-relative tile paths), `fileExists(file)`, and `lineCount(file)`, which returns `undefined` for a missing file.
- `CitationFailure`: one failure, with `row` (the id cell, or `row <n>`), `column` (`tile | source | item | severity | fix | table`) and a `reason` sentence.
- `CheckResult`: `{ checked, failures }`, where `checked` is the number of finding rows examined and `failures` are in row order.
- `cellsOf`: splits a table line into trimmed cells. It honors escaped `\|`.
- `columnsOf` / `isFindingsTable`: map header cells to column indexes. A findings table is one with both a `tile` and a `severity` column.
- `sourceProblemOf`: validates a `file:line` or `file:from-to` citation. It checks the format, that the file exists, and that the range is within 1..lineCount.
- `checkRow`: checks one row for these problems:
  - the tile is not in the manifest, or is in the manifest but not on disk;
  - the source citation does not resolve;
  - the item is neither `D1`–`D17` nor `+ name — anchor`;
  - the severity is not `S1`–`S3`;
  - the fix has no letter or digit.

## Relationships
- `scripts/audit/design-manual/scripts/check.ts`: the CLI that calls `checkReport`. It builds `CitationSources` from the manifest and the disk.
- `tests/unit/scripts/audit/check-report.spec.ts`: unit tests that supply fixture-backed `CitationSources`.

## Notes
- A report with no tables at all passes (0 rows checked). A report that has tables but no findings table fails with a `table` failure, so a mangled header cannot become a silent pass.
- Header detection is case-insensitive. The source column matches a header containing `file:line` or `source`. The `id`, `item`, `tile`, `severity` and `fix` headers must match exactly.
- A table ends at the first line that does not start with `|`. A new table then gets its own header detection, and row numbering restarts.
- Backticks are stripped from cells before checking.
- If a row has no id cell, or the id is empty, it is labelled `row <n>`, counted within its table.
- A missing cell is treated as an empty string, so it fails the relevant check instead of throwing.
