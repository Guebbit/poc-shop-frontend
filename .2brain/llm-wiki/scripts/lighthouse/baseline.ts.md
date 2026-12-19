---
source: scripts/lighthouse/baseline.ts
generated_at: 2026-12-19T10:53:28.363128+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/baseline.ts

## Purpose
Defines the committed Lighthouse timing baseline and the "ratchet" that updates it. A metric is recorded only when it improves, and a new case is recorded at its first measurement. Raising a number is left to a person's commit. Nothing here gates a build (D3): timing is a report, not a verdict.

## Key elements
- `LIGHTHOUSE_BASELINE_PATH` is the path of the committed baseline, relative to the repo root (value: `lighthouse-baseline.json`).
- `PROPOSED_BASELINE_PATH` is where the runner writes the proposed baseline next to its reports (value: `reports/lighthouse/lighthouse-baseline.json`).
- `CaseMetrics` holds the medians for one case: `lcp`, `fcp`, `tbt`, `si`, `cls` and `performance` (0-100).
- `BaselineEnvironment` records `lighthouseVersion`, `chromeVersion` and `benchmarkIndex`, because timings from different machines are not comparable.
- `LighthouseBaseline` is the file shape: `generatedAt`, `environment`, and `cases` keyed by `<module>/<name>`.
- `RatchetResult` is what `ratchet` returns: the new `baseline` plus the `added`, `improved` and `dropped` lists for the printed summary.
- `ratchet(current, measured, environment, declared, generatedAt)` is a pure function that applies one run to the baseline:
  - It walks only the declared case ids and skips any with no measurement.
  - A case with no previous entry is added as measured.
  - For an existing case, `lcp`, `fcp`, `tbt`, `si` and `cls` are replaced only if the new value is lower. `performance` is replaced only if it is higher.
  - Regressions are ignored, so the previous value stays.
  - Ids in the old baseline that are no longer declared are reported as `dropped` and omitted from the result.
  - `generatedAt` and `environment` always come from the current run.
- `readBaseline(file?)` reads and JSON-parses the baseline. It returns `undefined` if the file is missing.

## Relationships
The neighbor scripts are `evaluate.ts`, `pull-baseline.ts`, `run.ts`, `summary.ts` and `update-baseline.ts`. This page only shows what `baseline.ts` exports for them: the types, the path constants, `ratchet` and `readBaseline`. Their exact usage is not visible from this file. The paths and the `ratchet` signature fit the runner producing a proposed baseline and an update step applying it.

`tests/unit/scripts/lighthouse/baseline.spec.ts` and `evaluate.spec.ts` are the related unit tests.

## Notes
- The baseline's environment is replaced by the current run's on every ratchet, even when no metric improved.
- `readBaseline` does no validation. It casts the parsed JSON to `LighthouseBaseline`, and an existing but malformed file will throw or yield bad data.
- Per its header, this follows the same rule as `scripts/mutation/baseline.ts`, and it points to the "baseline and ratchet" section of the Lighthouse build docs.
