---
source: scripts/lighthouse/run.ts
source_sha256: f04e6baad3d5634e797c964a370508d3b705b7061d3b262f2a1171afa279f70e
context_sha256: 601141bdce2bcba9583e0b7c4eb5a8dd720031d71c75426a6f34b2e71959ce1a
generated_at: 2026-12-14T09:44:42.825707+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/run.ts

## Purpose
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
