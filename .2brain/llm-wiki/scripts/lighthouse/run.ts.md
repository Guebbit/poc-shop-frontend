---
source: scripts/lighthouse/run.ts
source_sha256: f04e6baad3d5634e797c964a370508d3b705b7061d3b262f2a1171afa279f70e
context_sha256: f33dada22ef29ac6ec6f56d16f50886ba031b7566e1a68b8e351db04b44441e3
generated_at: 2026-12-19T10:54:14.402510+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/run.ts

## Purpose
Entry-point script (`tsx`) that runs the Lighthouse audit over every case, measuring each one several times, evaluating the results against a stored baseline, and writing reports. It is run by `npm run test:lighthouse`, which builds the app and starts both servers. Configuration comes from env variables rather than flags, because the npm script passes its arguments to `start-server-and-test`.

## Key elements
- **Env knobs**
  - `LIGHTHOUSE_RUNS` is the number of runs per case. It defaults to 3, and the nightly job uses 5.
  - `LIGHTHOUSE_MODE` is `compare` (the default) or `measure`. In `measure` mode every failure is a warning and the baseline is written.
- **Exit codes**: 0 means fine. 1 means a hard finding (`evaluation.failures` is non-empty). 2 means no backend, no reports, or the sink port is taken. Exit 2 is set by the top-level `.catch`.
- `process.loadEnvFile()`: loads `.env` into `process.env` at startup. A missing file is ignored.
- `REPORT_DIR` (`reports/lighthouse`): output folder, gitignored.
- `discoverCases()`: globs `src/modules/*/tests/lighthouse.ts`, imports each file's `lighthouseCases`, and appends the shared `siteCases`. Deleting a module therefore removes its cases.
- `readdirSyncSafe()`: `readdirSync` that returns `[]` for a missing folder.
- `readScenario()`: fetches `${backendOrigin()}/__test/scenario` to get the `ScenarioDescription` the demo backend seeded. If the backend doesn't answer, it throws an error that is reported with exit 2.
- `writeReports()`: writes one JSON file per run (the LHR) under `reports/lighthouse/<case>/`. It also writes one HTML report, named after the case with `/` replaced by `-`, for the run closest to the median.
- `collectAll()`: measures cases sequentially with `collectCase`, writes each case's reports, and collects `CaseRuns` plus every `MeasuredRun`.
- Main promise chain:
  - Discovers cases, reads the scenario, and starts the analytics sink in parallel.
  - Launches the audit browser, collects all cases, and calls `evaluate()` with the baseline, `SITE_EXCEPTIONS` and the mode.
  - Writes the proposed baseline (`PROPOSED_BASELINE_PATH`) and a Markdown and a JSON summary into the report folder, then prints the summary.
  - Closes the browser and the sink in `finally` blocks.

## Relationships
- `scripts/e2e/ports.ts`: supplies `backendOrigin()`, used to reach the demo backend.
- `scripts/lighthouse/analytics-sink.ts`: `startAnalyticsSink()` runs for the whole audit and is closed at the end.
- `scripts/lighthouse/baseline.ts`: supplies `readBaseline`, `LIGHTHOUSE_BASELINE_PATH` and `PROPOSED_BASELINE_PATH`.
- `scripts/lighthouse/chrome.ts`: `launchAuditBrowser()` and the `AuditBrowser` type.
- `scripts/lighthouse/collect.ts`: `collectCase()` performs the runs and returns `MeasuredRun`s.
- `scripts/lighthouse/evaluate.ts`: `evaluate()`, `closestToMedian()` and the `CaseRuns` and `Mode` types.
- `scripts/lighthouse/summary.ts`: `renderSummary()` produces the Markdown summary.
- `tests/lighthouse/site.ts`: supplies `siteCases` and `SITE_EXCEPTIONS`.
- `tests/support/lighthouse/case.ts`: defines the `LighthouseCase` type.
- `tests/support/scenario-description.ts`: defines the `ScenarioDescription` type.
- `src/infrastructure/utils/logger.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbors, but this file shows no direct interaction with either. It logs with plain `console`.

## Notes
- `PROPOSED_BASELINE_PATH` is written on every run, in both modes. It holds `generatedAt`, the environment taken from the first measured run (Lighthouse version, Chrome user agent, benchmark index), and the per-case medians.
- The proposed baseline's environment comes from the first run of the first case only.
- The script reads `measured[0]`, so it assumes at least one run was produced.
- The comment on `.env` loading says it mirrors `run-shards.ts`.
