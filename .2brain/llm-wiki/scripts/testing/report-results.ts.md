---
source: scripts/testing/report-results.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:48:31.373791+00:00
=======
generated_at: 2026-12-19T06:07:21.948645+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/report-results.ts

## Purpose
<<<<<<< HEAD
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
=======
A CLI script (`npm run test:report`) that reads a test runner's JSON report (Jest `--json` or Vitest `json` reporter, which share a shape) and prints a per-module summary: tests, failures and time. It also lists the slowest suites and tests, and names each failure by module. It exists because the other test tooling is layer-shaped (`test:unit`, `test:contract`, CI jobs) and can't say which module owns a red build or what a module's tests cost.

## Key elements
- `REPO_ROOT` – `process.cwd()`, used instead of `__dirname`/`import.meta.url` so the same file works unchanged in CommonJS and ESM repos.
- `DEFAULT_REPORT` – the default report path, a `reports/test-report.json` location under `REPO_ROOT`.
- `SLOWEST` – 8, the number of rows in each "slowest" list.
- `SuiteResult` / `Report` – the slice of the JSON report that is read: `testResults[]` of files, each with `assertionResults[]`, plus the `num*Tests` totals.
- `bucketOf(file)` – maps a test file path to a bucket label:
  - `src/modules/<name>/…` → `<name>`
  - `tests/<layer>/…` → `(layer)`
  - `src/<area>/…` → `(area)`
  - anything else → `(other)`
- `readReport(file)` – parses the JSON. If the file is missing, it prints how to produce one (`npm run test:unit:ci`) and exits with code 2.
- `Bucket` / `buckets` – per-label totals of suites, tests, failed tests and milliseconds.
- `rows` – the buckets sorted with modules first (alphabetical), then parenthesised layer/area buckets.
- `seconds(ms)` – formats milliseconds as `1.2s`.

At module top level (no exported API), the script then prints:
1. A headline with total, passed, failed and pending counts and summed suite time.
2. The per-bucket table.
3. The slowest suites.
4. The slowest individual tests, tagged by bucket.
5. A failures section, shown only when there are failures. Each entry gives the bucket, test name, file and the first line of the failure message.

## Relationships
No graph neighbors. It depends only on Node's built-in `node:fs` and `node:path` modules. Its header comments describe it as a fork of the backend's copy of this script, which is not kept in step with it.

## Notes
- The report path is the first CLI argument (resolved against the cwd). Otherwise it is `DEFAULT_REPORT`. Despite the comment on `DEFAULT_REPORT` saying it is "overridable", the only override is the CLI argument.
- A missing report file is the only way this script exits non-zero (exit 2). It never exits non-zero because of test failures, since the runner has already gated on those.
- The "suite time" is the sum of per-suite `endTime - startTime`. With parallel workers this exceeds the real wall-clock time. A suite with no timings counts as 0 ms.
- Only assertions with status `failed` count as failures. The headline uses the report's own `num*Tests` totals, with absent values treated as 0.
- JSON was chosen over JUnit because it needs no extra dependency (Jest would need `jest-junit`) and carries more detail. The header suggests adding a JUnit reporter alongside this script, not replacing it, if PR-line annotations are ever wanted.
>>>>>>> core
