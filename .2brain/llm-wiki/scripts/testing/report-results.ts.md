---
source: scripts/testing/report-results.ts
generated_at: 2026-12-14T09:48:31.373791+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/report-results.ts

## Purpose
A `tsx` CLI (`npm run test:report`) that reads a test runner's JSON report and prints a per-module summary of tests, failures and time, plus the slowest suites and tests and a list of failures named by module. It exists because logs and the layer-shaped test scripts can't show which module owns a failure or what a module's tests cost. It is a fork of the backend's script and is not kept in step with it. It is not listed in `SHARED_FILES` (`scripts/pairing/spec-identity.ts`).

## Key elements
- `REPO_ROOT` / `DEFAULT_REPORT`: `process.cwd()` and a default report path of `reports/test-report.json` under it, which the `test:*:report` scripts write to. The first CLI argument overrides the report path.
- `SLOWEST`: the row limit (8) for the "slowest" sections.
- `SuiteResult` / `Report`: the slice of Jest-style `--json` output that is read. Vitest's `json` reporter emits the same shape.
- `bucketOf(file)`: maps a test path to a label.
  - `src/modules/<name>/...` gives `<name>`.
  - `tests/<layer>/...` gives `(layer)`.
  - `src/<area>/...` gives `(area)`.
  - Anything else gives `(other)`.
- `readReport(file)`: parses the JSON. If the file is missing, it prints how to produce one (`npm run test:unit:ci`) and exits with code 2.
- `Bucket` / `buckets`: per-bucket suite count, test count, failed count and summed suite time.
- `rows`: buckets sorted with modules first (alphabetical), then parenthesised layer buckets.
- Output, in order:
  1. A headline of totals and suite time.
  2. The per-bucket table.
  3. The slowest suites.
  4. The slowest tests.
  5. A failures section, printed only when there are failures. It shows the bucket, the file and the first line of the first failure message.

All logic runs at module top level. Nothing is exported.

## Relationships
The neighbor `tests/e2e/specs/journeys/op35-staff-sessions-idle-out.cy.ts` is a Cypress journey spec. The file content shows no import or call between the two, so the link is only through the dependency graph. The script classifies `tests/<layer>/` paths by layer, and a spec under `tests/e2e/` would fall into an `(e2e)` bucket if it appeared in a report.

## Notes
- It always exits 0 on a successful read. The runner has already gated pass/fail, so a second verdict here could duplicate or contradict it.
- It reads JSON rather than JUnit because JSON needs no extra dependency and carries more data. A JUnit reporter should be added alongside it, not instead of it, if PR annotations are wanted.
- It uses `process.cwd()` rather than `__dirname` or `import.meta.url` so the same file works in CommonJS and ESM repos. It must be run from the package root, for example via `npm run`.
- The "suite time" is summed across suites, so with parallel workers it exceeds real wall-clock time. A suite missing start or end times counts as 0 ms.
- Only tests with status `failed` are counted as failures in the table and the failures list. The pending count comes from the report's own `numPendingTests`.
