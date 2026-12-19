---
source: scripts/e2e/spec-durations.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:38:38.514320+00:00
=======
generated_at: 2026-12-19T06:03:00.380667+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/spec-durations.ts

## Purpose
<<<<<<< HEAD
Supplies per-spec-path measured durations to the e2e shard balancer. Cypress runs append each spec's wall-clock time to a JSONL report. This module reads that report back and combines it with committed median weights and the hand-written `SECONDS` table, so specs are weighed by their real cost and not by a basename shared across modules (e.g. the 15 `a11y.cy.ts` files).

## Key elements
- `SPEC_DURATIONS_FILE`: `reports/e2e/durations.jsonl`, the append-only report (gitignored under `reports/`).
- `SpecDuration`: one line of the report, `{ spec, seconds }`.
- `recordSpecDuration(entry, file?)`: creates the directory and appends one JSON line with `appendFileSync`.
- `readSpecDurations(file?)`: returns spec to seconds. Later entries win, and unparseable lines are skipped.
- `SPEC_SECONDS_FILE`: the committed `spec-seconds.json` path next to this file, holding median seconds per spec path.
- `SESSION_MODES` / `SessionMode` / `SpecSecondsFile`: the modes `jwt` and `cookie`, and the committed file shape, one table per mode.
- `currentSessionMode(env?)`: reads `E2E_SESSION_MODE`. `cookie` gives `cookie`, anything else gives `jwt`.
- `readCommittedSpecSeconds(mode?, file?)`: reads one mode's committed table, or `{}` if the file is missing.
- `withModeSeconds(current, mode, medians)`: returns the weights file with only that mode's table replaced.
- `medianSpecSeconds(file?, only?)`: the median per spec across all recorded runs, rounded to whole seconds, with keys sorted. It can be limited to a set of specs.
- `resolveSpecSeconds(files, recorded?, committed?)`: returns `{ seconds, unmeasured }`. Lookup order is this checkout's recordings, then committed medians, then `SECONDS[basename]`. Specs with no positive value are listed in `unmeasured`.

## Relationships
- `shard-balancer.ts`: imports its `SECONDS` table as the last-resort fallback, keyed by basename.
- `cypress.config.ts`: its `after:spec` hook records spec durations through this module. It reads `E2E_SESSION_MODE` the same way `currentSessionMode` does.
- `run-shards.ts`: keys weight lookups by full relative path using these weights.
- `write-spec-seconds.ts`: refreshes the committed weights file that `readCommittedSpecSeconds` reads and that `withModeSeconds` and `medianSpecSeconds` help build.
- `print-live-shard.ts`, `scripts/lighthouse/evaluate.ts`: listed as neighbors in the dependency graph. This file's content shows no direct interaction with them.
- `tests/unit/scripts/e2e/spec-durations.spec.ts` and `live-shard.spec.ts`: the unit tests. The `file`, `environment`, `recorded` and `committed` parameters can be overridden so tests can point elsewhere.

## Notes
- Appends are single short lines so that concurrent shards writing the same file cannot interleave partial lines. The approach and the skip-bad-lines behavior mirror `flaky-report.ts`.
- `readSpecDurations` keeps the latest value per spec, while `medianSpecSeconds` uses the median, so one slow run (cold runner, retry) does not move the committed weight.
- A recorded or committed value of 0 or less counts as unmeasured, so a spec that skipped itself does not get a zero weight. Unmeasured specs are absent from `seconds` (the balancer weighs them at the mean).
- jwt and cookie weights are never pooled, because their timings come from different backends.
- Parsed lines are cast to `SpecDuration` without validation, on the assumption that this module is the only writer.
=======
Supplies per-spec measured durations to the e2e shard balancer, keyed by the spec's full repo-relative path rather than its basename. Cypress's `after:spec` hook appends each spec's duration to a JSONL report, and this module reads that report back. It also reads and builds the committed median weights file, so the balancer improves as real runs accumulate and still works on a CI runner with no history.

## Key elements
- `SPEC_DURATIONS_FILE`: `reports/e2e/durations.jsonl`, the gitignored report that every Cypress process appends to.
- `SpecDuration`: the `{ spec, seconds }` shape of one report line.
- `recordSpecDuration(entry, file?)`: creates the directory if needed and appends one JSON line with `appendFileSync`.
- `readSpecDurations(file?)`: returns seconds per spec path. Later lines win, and unparseable lines are skipped.
- `SPEC_SECONDS_FILE`: the committed weights file, `spec-seconds.json` in this file's directory.
- `SESSION_MODES`, `SessionMode`, `SpecSecondsFile`: the modes `jwt` and `cookie`, and a weights file holding one table per mode.
- `currentSessionMode(env?)`: reads `E2E_SESSION_MODE`. `cookie` selects cookie mode and anything else selects `jwt`.
- `readCommittedSpecSeconds(mode?, file?)`: returns one mode's committed table, or `{}` if the file is missing.
- `withModeSeconds(current, mode, medians)`: returns the weights file with only the given mode's table replaced.
- `medianSpecSeconds(file?, only?)`: computes the median seconds per spec over all recorded runs. The result is rounded, has sorted keys, and can be filtered to the specs in `only`.
- `resolveSpecSeconds(files, recorded?, committed?)`: returns `{ seconds, unmeasured }` for the given spec paths.

## Relationships
- `shard-balancer.ts`: `resolveSpecSeconds` imports its hand-written `SECONDS` table (keyed by basename) as the last fallback.
- `cypress.config.ts`: its `after:spec` hook calls `recordSpecDuration`. It reads `E2E_SESSION_MODE` the same way `currentSessionMode` does.
- `run-shards.ts`: looks up spec weights by full path, using the resolved seconds and the `unmeasured` list. `print-live-shard.ts` is a related consumer in the same scripts folder.
- `write-spec-seconds.ts`: the writer of the committed weights file, using `medianSpecSeconds` and `withModeSeconds`.
- Tests in `tests/unit/scripts/e2e/spec-durations.spec.ts` and `tests/unit/scripts/e2e/live-shard.spec.ts` cover this module and its consumers. `scripts/lighthouse/evaluate.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbors, but nothing in this file shows how they interact with it.

## Notes
- Weight lookup order in `resolveSpecSeconds`: this checkout's recordings, then the committed medians, then `SECONDS` by basename (with the `.cy.ts` suffix stripped).
- A recorded or committed value of `0` or less counts as unmeasured, so a spec that skipped itself does not get a weight of 0.
- Unmeasured specs are left out of `seconds`, so the balancer weighs them at the mean. They are listed in `unmeasured` so callers can warn.
- Each record is one short `appendFileSync` line so that concurrent shards cannot interleave partial lines. This is the same approach as `flaky-report.ts`.
- The committed table uses the median rather than the latest value, so one slow run does not shift a weight. The report reader uses the latest value.
- jwt and cookie tables are never pooled, because their timings come from different backends.
- The parsed JSON is cast to `SpecDuration` and `SpecSecondsFile` without validation, on the assumption that this repo's own writers produced the files.
- `readCommittedSpecSeconds` returns `undefined` rather than `{}` if the file exists but has no table for the requested mode. The type does not reflect this.
>>>>>>> core
