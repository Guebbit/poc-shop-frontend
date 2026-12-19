---
source: scripts/mutation/run-tests.ts
<<<<<<< HEAD
source_sha256: d299bbe3d75763dd5a5921e28a79f5c512419873d4d4f2805443cf87d1837d17
context_sha256: ac39acb4d826560c5cebfc3644538dfa8806eed2ee49140391825222feecbd85
generated_at: 2026-12-14T09:46:49.597329+00:00
=======
source_sha256: c637f51380da386fbf45a6c12bfaf638ca84e0b34ef64f7c95cb1965b1e579ca
context_sha256: e2cab637ef0df547c3336d8742d5f8ba402e7cdfa96fdc7f7cd832a8bee5efdc
generated_at: 2026-12-19T06:06:05.362558+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/run-tests.ts

## Purpose
<<<<<<< HEAD
Wrapper around Stryker, run via `npm run test:mutation`. It does four things a JSON config can't: reads machine-specific settings from `.env`, clears leftover sandboxes before a run, aborts runs stuck in an out-of-memory restart loop, and keeps the mutation report whole after a partial (`--mutate`) run. The backend has a similar but not identical wrapper at the same path.

## Key elements
- `REPO_ROOT` / `SANDBOX_ROOT`: repo root (two levels up from this file) and Stryker's `.stryker-tmp/` scratch directory.
- `process.loadEnvFile()`: loads `.env` into `process.env`. A missing file is ignored, which is the normal CI case.
- `positiveInteger`: parses an env value into a positive integer, or `undefined`.
- `resolveConcurrency()`: returns `STRYKER_CONCURRENCY` if set. Otherwise it returns the lower of `CPUs - 1` and `(total RAM − 2048 MB reserve) / 2500 MB` per worker, with a minimum of 1. The 2500 MB figure (`STRYKER_WORKER_PEAK_MB_ESTIMATE`) is an estimate, not a measurement.
- `heapMb` / `childEnvironment`: if `STRYKER_WORKER_HEAP_MB` is set, appends `--max-old-space-size=<n>` to the child's `NODE_OPTIONS`.
- `strykerArguments`: `run`, then a computed `--concurrency` unless the caller passed one, then all other CLI args.
- `partial` / `previous`: detect `--mutate`, `-m` or `--mutate=`. If so, snapshot the existing report and its mtime.
- `keepReportWhole()`: if Stryker wrote a new report, merges it over the previous one with `overlayReport`. It writes the merged JSON, redraws the HTML with `renderHtml`, and logs the file count.
- `main()`:
  - Deletes `.stryker-tmp`.
  - Logs the chosen concurrency and heap.
  - Spawns `npx stryker …` with stdout piped (forwarded unchanged) and stdin/stderr inherited.
  - Counts `ran out of memory` occurrences in stdout.
  - On exit, mirrors Stryker's exit code.
- `OOM_LIMIT` (6) / `OOM_WINDOW_MS` (10 min): once 6 restarts have been seen and the run is still inside the first 10 minutes, it prints a diagnostic, sends SIGTERM, and exits 1.

## Relationships
- `./baseline`: supplies `MUTATION_REPORT_PATH`, the location of the report that is read, merged and rewritten.
- `./overlay`: supplies `overlayReport`, `renderHtml` and the `StrykerReport` type, used to merge partial runs into the existing report and page.
- `../fail-script`: `failScript` is the `.catch` handler for `main()`.

## Notes
- An explicit `--concurrency` flag overrides the env and computed values. This keeps CI's `--concurrency 3` authoritative on runners with no `.env`.
- The OOM guard only fires inside the first 10 minutes. A run that restarts beyond that window is not aborted.
- An OOM abort exits 1 without merging the report.
- Merging also runs after a failed Stryker exit, as long as a new report file was written.
- If `--mutate` is passed but no previous report exists, nothing is merged.
- The OOM guard is precautionary. This repo has not hit the loop, because vitest transforms with esbuild and does no type-checking. Enabling vitest's `typecheck` option is the first thing the abort message says to check.
=======
Executable wrapper (`tsx`) behind `npm run test:mutation` that launches Stryker instead of calling `stryker run` directly. It does four things a JSON config can't: reads machine-specific settings from `.env`, clears leftover sandboxes, aborts a run stuck in an out-of-memory restart loop, and keeps the mutation report whole after a partial (`--mutate`) run. A backend repo has a similar wrapper with a different scratch root and OOM hint.

## Key elements
- `REPO_ROOT` / `SANDBOX_ROOT`: the repo root (two levels above this file) and `.stryker-tmp/`, which is removed before each run.
- `process.loadEnvFile()`: loads `.env` into `process.env`. A missing file is silently ignored, which is the normal case in CI.
- `positiveInteger`: parses an env var into a positive integer, or `undefined` if the value is unset, empty or invalid.
- `resolveConcurrency`: uses `STRYKER_CONCURRENCY` if set. Otherwise it takes the lower of `CPUs - 1` and `(total RAM - OS_RESERVE_MB) / STRYKER_WORKER_PEAK_MB_ESTIMATE` (2500 MB, an estimate), with a floor of 1.
- `strykerArguments`: `run`, then `--concurrency <n>` unless the caller passed a `--concurrency*` flag, then all the caller's CLI args.
- `childEnvironment`: adds `--max-old-space-size=<STRYKER_WORKER_HEAP_MB>` to `NODE_OPTIONS` when that variable is set.
- `partial` / `previous`: detect `--mutate`, `-m` or `--mutate=`, and snapshot the existing report and its mtime before the run.
- `keepReportWhole`: if Stryker wrote a new report, merges it over the previous one with `overlayReport`, rewrites the JSON, and redraws the HTML page with `renderHtml`.
- `OOM_LIMIT` (6) / `OOM_WINDOW_MS` (10 min): thresholds for the OOM guard.
- `main`: removes the sandbox, logs the settings, spawns `npx stryker` with stdout piped (forwarded unchanged) and counts `ran out of memory` occurrences. If the limit is hit within the window, it prints guidance and sends `SIGTERM`. On exit it merges the report and mirrors Stryker's exit code.

## Relationships
- `./baseline`: supplies `MUTATION_REPORT_PATH`, the report location used for reading, writing and logging.
- `./ci/merge`: supplies `overlayReport`, `renderHtml` and the `StrykerReport` type, used to merge partial runs.
- `../fail-script`: `failScript` is the `.catch` handler for `main()`.

## Notes
- An explicit CLI `--concurrency` beats the env var and the computed value. This keeps CI's `--concurrency 3` authoritative on runners with no `.env`.
- The OOM abort fires only if the restart count reaches 6 within the first 10 minutes. When it fires, the process exits 1 and skips report merging.
- The sandbox is cleared up front because Stryker only removes `.stryker-tmp/` on a clean exit, so killed runs leave copies behind.
- The OOM guard is defensive. Per the file's comments, this repo hasn't hit the loop, and enabling vitest's `typecheck` option is the setting that could cause it.
- Only stdout is piped and scanned. stdin and stderr are inherited.
>>>>>>> core
