---
source: scripts/lighthouse/run.ts
source_sha256: f04e6baad3d5634e797c964a370508d3b705b7061d3b262f2a1171afa279f70e
<<<<<<< HEAD
context_sha256: 601141bdce2bcba9583e0b7c4eb5a8dd720031d71c75426a6f34b2e71959ce1a
generated_at: 2026-12-14T09:44:42.825707+00:00
=======
context_sha256: f33dada22ef29ac6ec6f56d16f50886ba031b7566e1a68b8e351db04b44441e3
generated_at: 2026-12-19T06:04:13.102703+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/run.ts

## Purpose
<<<<<<< HEAD
Entry-point script (`tsx`) that runs the Lighthouse audit over every registered case, compares the results against a stored baseline, and writes reports plus a summary. It is run via `npm run test:lighthouse`, which builds the app and starts both servers (via `start-server-and-test`) before invoking it. Configuration comes from env variables rather than flags.

## Key elements
- **Env knobs**: `LIGHTHOUSE_RUNS` (runs per case, default 3) and `LIGHTHOUSE_MODE` (`compare` by default, or `measure`). `.env` is loaded with `process.loadEnvFile()`, and a missing file is ignored.
- **`REPORT_DIR`**: `reports/lighthouse` (gitignored).
- **`discoverCases()`**: globs `src/modules/*/tests/lighthouse.ts`, dynamically imports each file's `lighthouseCases`, and appends the site's `siteCases`. Deleting a module therefore removes its cases.
- **`readdirSyncSafe()`**: `readdirSync` that returns `[]` for a missing folder.
- **`readScenario()`**: fetches `${backendOrigin()}/__test/scenario` to get the `ScenarioDescription` the demo backend seeded. It throws a descriptive error if the backend doesn't answer.
- **`writeReports()`**: writes each run's JSON to `reports/lighthouse/<case>/run-N.json`. It also writes `<case with / → ->.html`, the HTML of the run nearest the median (via `closestToMedian`).
- **`collectAll()`**: measures cases sequentially with `collectCase` and returns `CaseRuns[]` plus all `MeasuredRun`s.
- **Main pipeline**: discovers cases, reads the scenario and starts the analytics sink in parallel. It then launches the audit browser, collects all cases and reads the baseline. Next it calls `evaluate`, writes the proposed baseline, writes a Markdown summary and a JSON copy of the evaluation into the report folder, prints the summary and sets the exit code.

## Relationships
- `tests/lighthouse/site` supplies `siteCases` and `SITE_EXCEPTIONS` (passed to `evaluate`).
- `tests/support/lighthouse/case` and `tests/support/scenario-description` supply the `LighthouseCase` and `ScenarioDescription` types.
- `scripts/e2e/ports` supplies `backendOrigin()`.
- `./analytics-sink` supplies `startAnalyticsSink()`, whose result is closed in a `finally`.
- `./baseline` supplies `readBaseline`, `LIGHTHOUSE_BASELINE_PATH` and `PROPOSED_BASELINE_PATH`.
- `./chrome` supplies `launchAuditBrowser` and the `AuditBrowser` type. The browser is closed in a `finally`.
- `./collect` supplies `collectCase` and the `MeasuredRun` type.
- `./evaluate` supplies `evaluate`, `closestToMedian` and the `CaseRuns` and `Mode` types.
- `./summary` supplies `renderSummary`.
- `docs/reference/package-scripts.md` is related through the `test:lighthouse` npm script. This file doesn't import it.
- `src/infrastructure/utils/logger.ts` is listed as a neighbor but is not used here. Output is written directly to the console.

## Notes
- **Exit codes**: 0 means success. 1 means `evaluation.failures` is non-empty. 2 means any thrown error: no backend, no reports, or the sink port is taken. Errors are printed as `[lighthouse] <message>`.
- **Measure mode**: per the header comment, every failure becomes a warning and the baseline is written.
- **Proposed baseline**: `PROPOSED_BASELINE_PATH` is written on every run, not just in measure mode. It records `generatedAt`, the Lighthouse and Chrome versions and `benchmarkIndex` (taken from the first measured run), and the per-case `evaluation.medians`.
- **Run order**: cases run one at a time, not in parallel.
- **Cleanup**: the browser and sink are closed in nested `finally` blocks, so they are released even when evaluation throws.
=======
Executable entry point (`tsx`) for the Lighthouse audit, run via `npm run test:lighthouse`. It discovers every audit case, measures each one several times in a launched browser, evaluates the results against a stored baseline, writes reports and a summary, and sets the process exit code. The build and both servers are started by the npm script, not this file.

## Key elements
- **Env knobs** (not flags, because the npm script passes its arguments to `start-server-and-test`):
  - `LIGHTHOUSE_RUNS` sets runs per case (default 3).
  - `LIGHTHOUSE_MODE` is `compare` (default) or `measure`. In `measure` mode every failure is a warning and the baseline is written.
- `process.loadEnvFile()` runs at startup, and a missing `.env` is ignored.
- `REPORT_DIR` (`reports/lighthouse`) is where reports go. It is gitignored.
- `discoverCases()` globs `src/modules/*/tests/lighthouse.ts`, dynamically imports each file's `lighthouseCases`, and appends the shared `siteCases`. `readdirSyncSafe` returns an empty list for a missing folder.
- `readScenario()` fetches `${backendOrigin()}/__test/scenario` from the demo backend to get the seeded `ScenarioDescription`. It throws a descriptive error if the backend does not answer.
- `writeReports()` writes one JSON file per run (one folder per case under the report directory). It also writes an HTML report of the run closest to the median, named after the case with slashes replaced by dashes.
- `collectAll()` measures cases sequentially with `collectCase`. It returns `CaseRuns[]` for evaluation and a flat list of all measured runs.
- The main promise chain does the following:
  1. Discovers cases, reads the scenario and starts the analytics sink, all in parallel.
  2. Launches the browser and collects all cases.
  3. Reads the baseline and calls `evaluate({ runs, baseline, siteExceptions: SITE_EXCEPTIONS, mode })`.
  4. Writes `PROPOSED_BASELINE_PATH`, containing a timestamp, environment info from the first run (Lighthouse version, Chrome user agent, benchmark index) and the evaluation's `medians`.
  5. Writes a Markdown summary and a JSON copy of the evaluation into the report directory, and prints the summary.
  6. Closes the browser and the sink in `finally` blocks.

## Relationships
- `scripts/e2e/ports.ts`: `backendOrigin()` gives the demo backend URL.
- `scripts/lighthouse/analytics-sink.ts`: `startAnalyticsSink()` is started before auditing and closed afterwards.
- `scripts/lighthouse/baseline.ts`: supplies `readBaseline`, `LIGHTHOUSE_BASELINE_PATH` and `PROPOSED_BASELINE_PATH`.
- `scripts/lighthouse/chrome.ts`: `launchAuditBrowser` and the `AuditBrowser` type.
- `scripts/lighthouse/collect.ts`: `collectCase` and the `MeasuredRun` type.
- `scripts/lighthouse/evaluate.ts`: `evaluate`, `closestToMedian`, and the `CaseRuns` and `Mode` types.
- `scripts/lighthouse/summary.ts`: `renderSummary` produces the markdown summary.
- `tests/lighthouse/site.ts`: `siteCases` and `SITE_EXCEPTIONS`.
- `tests/support/lighthouse/case.ts` and `tests/support/scenario-description.ts`: the `LighthouseCase` and `ScenarioDescription` types.
- `src/infrastructure/utils/logger.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbors, but this file's content shows no direct interaction with them.

## Notes
- Exit codes: 0 means no failures. 1 means `evaluation.failures` is non-empty. 2 means any thrown error, such as no backend, no reports or the sink port being taken. The catch handler logs `[lighthouse] <message>` and sets 2.
- The proposed baseline is written on every run, not only in `measure` mode. The file does not overwrite the committed baseline.
- Module case files are found by glob, so deleting a module removes its cases automatically.
>>>>>>> core
