---
source: scripts/audit/design-manual/scripts/check.ts
generated_at: 2026-12-14T09:27:59.785047+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/check.ts

## Purpose
A CLI script (`npm run audit:design:check -- <SCOPE>`) that validates the citations in a design review report. It loads the report and the capture manifest, then prints every row whose tile or `file:line` reference doesn't resolve. It exits 1 on any failure so the calling skill can drop the failing rows and count them.

## Key elements
- **`scope`**: read from `process.argv[2]`. If missing, prints a usage message to stderr and exits 2.
- **Report file selection**: uses `<SCOPE>.verified.md` in `REPORT_DIR` if it exists. Otherwise it falls back to `<SCOPE>.findings.md`, which is what exists before the verifier has run.
- **Manifest**: parses the capture manifest (a `manifest.json` file inside `CAPTURE_DIR`) as a `DesignCaptureManifest`.
- **`checkReport` call**: passes the report text plus three lookups:
  - `manifestTiles`: a `Set` of every tile `path` across all `manifest.shots`.
  - `fileExists`: wraps `existsSync`.
  - `lineCount`: the file's line count (split on `\n`), or `undefined` if the file is missing.
- **Output**: one line per failure, formatted `row · column: reason`. A summary line follows: `<reportFile>: N rows checked, M problems`.

## Relationships
- `check-report.ts`: provides `checkReport`, which holds the actual validation logic. This script only supplies the I/O and the lookups, and it prints the returned `checked` count and `failures`.
- `manifest.ts`: provides `CAPTURE_DIR`, `REPORT_DIR` and the `DesignCaptureManifest` type, which locate the inputs and describe the manifest's shape.

## Notes
- Exit codes: `0` means all citations resolved, `1` means one or more failures, and `2` means a usage error or a missing report or manifest file.
- When an input is missing, the error message names the missing file. It checks the report file first and names the manifest only if the report exists.
- Files are resolved with `existsSync` and `readFileSync` as given, so paths are interpreted relative to the process working directory unless the report cites absolute paths.
- The manifest JSON is parsed and cast without runtime validation.
