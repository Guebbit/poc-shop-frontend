---
source: scripts/audit/design-manual/scripts/check.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:27:59.785047+00:00
=======
generated_at: 2026-12-19T05:59:42.712240+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/check.ts

## Purpose
<<<<<<< HEAD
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
=======
CLI script behind `npm run audit:design:check -- <SCOPE>`. It checks the citations in a design review report. For each row, it verifies that the referenced screenshot tile and the `file:line` reference both resolve. It prints the rows that fail and exits non-zero, so the calling skill can drop those rows and count them.

## Key elements
- **`scope`**: read from `process.argv[2]`. If it's missing, the script writes a usage message to stderr and exits with code 2.
- **Report selection**: uses `<SCOPE>.verified.md` from `REPORT_DIR` if it exists. Otherwise it falls back to `<SCOPE>.findings.md`, which is the file that exists before the verifier has run.
- **Manifest loading**: reads the capture manifest (a `manifest.json` file inside `CAPTURE_DIR`) and parses it as a `DesignCaptureManifest`.
- **`checkReport(...)` call**: receives the report text plus three inputs:
  - `manifestTiles`: a set of every tile path across all `manifest.shots`.
  - `fileExists`: a check built on `existsSync`.
  - `lineCount`: the file's line count (split on `\n`), or `undefined` if the file is missing.
- **Output**: writes one stdout line per failure in the form `row · column: reason`. It ends with a summary of the form `<reportFile>: N rows checked, M problems`.

## Relationships
- **`check-report.ts`**: provides `checkReport`, which does the actual validation. It returns `{ checked, failures }`. This script only supplies the filesystem lookups and prints the results.
- **`manifest.ts`**: provides the `CAPTURE_DIR` and `REPORT_DIR` paths and the `DesignCaptureManifest` type.

## Notes
- Exit codes:
  - `0`: all citations resolve.
  - `1`: one or more failures.
  - `2`: usage error, or the report or manifest file is missing.
- If the report or manifest is missing, the error message names only one path. It names the manifest if the report exists, and the report otherwise.
- The `file` paths passed to `fileExists` and `lineCount` are used as given, so relative paths resolve against the process working directory.
- Line counts come from `split('\n')`. A file that ends with a trailing newline therefore counts one extra, empty line.
>>>>>>> core
