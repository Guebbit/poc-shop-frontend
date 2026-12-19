---
source: scripts/mutation/run-tests.ts
source_sha256: c637f51380da386fbf45a6c12bfaf638ca84e0b34ef64f7c95cb1965b1e579ca
context_sha256: e2cab637ef0df547c3336d8742d5f8ba402e7cdfa96fdc7f7cd832a8bee5efdc
generated_at: 2026-12-19T10:55:55.007391+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/run-tests.ts

## Purpose
Wrapper behind `npm run test:mutation` that runs Stryker instead of a bare `stryker run`. It does four things a JSON config can't: reads machine-specific settings from `.env`, clears leftover sandbox directories before a run, aborts early if Stryker enters an out-of-memory restart loop, and keeps the mutation report whole after a partial (`--mutate`) run.

## Key elements
- `REPO_ROOT` / `SANDBOX_ROOT`: repo root (two levels above this file) and `.stryker-tmp/`, which is deleted at the start of every run.
- `process.loadEnvFile()`: loads `.env` into `process.env`. A missing file is ignored, which is the normal case in CI.
- `positiveInteger`: parses an env value into a positive integer, or `undefined` if unset, empty or invalid.
- `resolveConcurrency`: returns `STRYKER_CONCURRENCY` if set. Otherwise it returns the lower of `CPUs - 1` and `(total RAM - OS_RESERVE_MB) / STRYKER_WORKER_PEAK_MB_ESTIMATE`, with a floor of 1.
- `STRYKER_WORKER_PEAK_MB_ESTIMATE` (2500), `OS_RESERVE_MB` (2048): constants used in the RAM-based concurrency cap. The 2500 figure is an estimate, not a measurement.
- `strykerArguments`: `run`, then a computed `--concurrency` (omitted if the caller passed one), then all passthrough CLI args.
- `childEnvironment`: adds `--max-old-space-size=<STRYKER_WORKER_HEAP_MB>` to `NODE_OPTIONS` when that variable is set.
- `OOM_LIMIT` (6) / `OOM_WINDOW_MS` (10 min): thresholds for treating restarts as a loop.
- `partial`, `previous`: detect `--mutate`, `--mutate=…` or `-m`. If the run is partial and a report exists, `previous` snapshots that report and its mtime.
- `keepReportWhole`: when a new report was written, merges it over the previous one with `overlayReport`. It then rewrites the JSON report and re-renders `index.html` with `renderHtml`.
- `main`: clears the sandbox, spawns `npx stryker …` with stdout piped (forwarded unchanged) and stdin/stderr inherited, and counts `ran out of memory` occurrences. If the count reaches `OOM_LIMIT` within the window, it prints a diagnostic, sends SIGTERM and exits 1. Otherwise it merges the report on exit and mirrors Stryker's exit code.

## Relationships
- `./baseline`: supplies `MUTATION_REPORT_PATH`, the location of the report this script reads, merges and rewrites.
- `./ci/merge`: supplies `overlayReport`, `renderHtml` and the `StrykerReport` type for the partial-run merge.
- `../fail-script`: `failScript` is the `.catch` handler for `main()`.

## Notes
- An explicit `--concurrency` flag beats the environment. This keeps the CI workflow's `--concurrency 3` authoritative on runners with no `.env`.
- The OOM check only fires when the limit is reached within the first 10 minutes of the run.
- On an OOM abort, the exit handler exits 1 and skips the report merge.
- The OOM guard is preventive. The comments say this repo hasn't hit the loop, because vitest uses esbuild and caches nothing per mutant. Enabling vitest's `typecheck` option is named as the setting that could cause it.
- A sibling backend wrapper at the same path has the same shape but cleans a different scratch root and has its own OOM hint.
- `import.meta.dirname` plus two `..` is deliberate. One level would point Stryker at `scripts/`.
