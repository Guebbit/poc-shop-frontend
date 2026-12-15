---
source: scripts/e2e/spec-durations.ts
generated_at: 2026-12-14T09:38:38.514320+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/spec-durations.ts

## Purpose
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
