---
source: scripts/mutation/run-tests.ts
source_sha256: d299bbe3d75763dd5a5921e28a79f5c512419873d4d4f2805443cf87d1837d17
context_sha256: ac39acb4d826560c5cebfc3644538dfa8806eed2ee49140391825222feecbd85
generated_at: 2026-12-14T09:46:49.597329+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/run-tests.ts

## Purpose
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
