---
source: scripts/audit/design-manual/scripts/check.ts
source_sha256: 74dfc8b392e12b43aa77dfea78a229bd5646cd4ee387e74214c813bcec34865e
context_sha256: c1416d4f44cc95bc68ed1c35749a0dbea6d3a7517dbd8475a847d773c56225da
generated_at: 2026-12-19T10:46:49.980564+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/check.ts

## Purpose
CLI script behind `npm run audit:design:check -- <SCOPE>`. It checks the citations in a design review. It verifies that each row's screenshot tile and `file:line` reference resolves, prints every row that doesn't, and exits 1 on any failure. The review skill can then drop those rows and count them.

## Key elements
- **`scope`**: `process.argv[2]`. If it is missing, the script writes usage to stderr and exits 2.
- **Report selection**: uses `<SCOPE>.verified.md` from `REPORT_DIR` if it exists. Otherwise it falls back to `<SCOPE>.findings.md`, which is what exists before the verifier has run.
- **Manifest loading**: reads `manifest.json` from `CAPTURE_DIR`, parsed as `DesignCaptureManifest`.
- **Existence guard**: if the report or the manifest is missing, it reports the missing path and exits 2.
- **`checkReport` call**: receives the report text and three inputs:
  - `manifestTiles`: a `Set` of every `tile.path` across all `manifest.shots`.
  - `fileExists`: a wrapper around `existsSync`.
  - `lineCount`: the number of lines in a file, or `undefined` if the file is missing.
- **Output**: prints one line per failure as `row · column: reason`, then a summary `<reportFile>: N rows checked, M problems`.

## Relationships
- **`check-report.ts`**: provides `checkReport`, which does the actual validation and returns `{ checked, failures }`. This file only supplies the I/O (file reads and existence checks) and prints the results.
- **`manifest.ts`**: provides `CAPTURE_DIR`, `REPORT_DIR` and the `DesignCaptureManifest` type, which locate and describe the capture manifest and report folder.

## Notes
- Exit codes: `0` means all citations resolve, `1` means at least one problem, `2` means a usage error or a missing input file.
- The manifest is cast with `as` and not validated at runtime.
- `lineCount` splits on `\n`, so a trailing newline adds one to the count.
