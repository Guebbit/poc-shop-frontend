---
source: scripts/testing/report-results.ts
generated_at: 2026-12-19T10:57:27.665043+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/report-results.ts

## Purpose
A `tsx` script (`npm run test:report`) that reads a runner's JSON report and prints a per-module summary: test counts, failures and time. It also lists the slowest suites and tests and names each failure by its module. It exists because raw logs and the layer-shaped npm scripts (`test:unit`, `test:contract`, CI jobs) can't show which module owns a failure or what a module's tests cost. It is a fork of the backend's script and is not kept in step with it.

## Key elements
- `REPO_ROOT` is `process.cwd()`, used instead of `__dirname` or `import.meta.url` so the file works unchanged in CommonJS and ESM repos.
- `DEFAULT_REPORT` is the path `reports/test-report.json` under the repo root, where the `test:*:report` scripts write. The first CLI argument overrides it.
- `SLOWEST` is 8, the number of rows in each "slowest" section.
- `SuiteResult` and `Report` describe the part of Jest's `--json` shape that is read. Vitest's `json` reporter emits the same shape.
- `bucketOf(file)` maps a test path to a label:
  - `src/modules/<name>/...` becomes `<name>`.
  - `tests/<layer>/...` becomes `(<layer>)`.
  - Other `src/<area>/...` becomes `(<area>)`.
  - Anything else becomes `(other)`.
- `readReport(file)` parses the JSON. If the file is missing, it prints a hint to run `npm run test:unit:ci` and exits with code 2.
- Top-level code runs the whole report on import and prints four things in order:
  1. a headline with totals and summed suite time;
  2. a per-bucket table, with modules sorted first and alphabetically, then the `(layer)` buckets;
  3. the slowest suites and slowest tests;
  4. a failures section, printed only if there are failures, with each failure's bucket, file and first failure-message line.

## Relationships
The neighbor `tests/e2e/specs/journeys/op35-staff-sessions-idle-out.cy.ts` is a Cypress spec. The script's content doesn't import it or reference it. It reads only Jest/Vitest-shaped JSON, so nothing in the file shows a direct interaction.

## Notes
- Suite time is `endTime - startTime` summed across suites. With parallel workers it exceeds real wall-clock time, and a suite with no timings counts as 0.
- The script always exits 0 after a successful read. The runner has already gated on the result, so a second verdict here could duplicate or contradict it.
- The module-level code means the file has no exports and is meant to be run directly.
- JSON was chosen over JUnit because it needs no extra dependency and carries per-assertion durations and full failure messages. A JUnit reporter would be added alongside this script, not replace it.
- The header says the file is not in `SHARED_FILES` (`scripts/pairing/spec-identity.ts`).
