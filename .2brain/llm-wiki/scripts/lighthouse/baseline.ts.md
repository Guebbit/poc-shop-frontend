---
source: scripts/lighthouse/baseline.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:43:18.170338+00:00
=======
generated_at: 2026-12-19T06:03:30.518031+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/baseline.ts

## Purpose
<<<<<<< HEAD
Defines the Lighthouse timing baseline format and the "ratchet" that updates it. A metric is only recorded when it improves, a new case is recorded at its first measurement, and raising a number is left to a person's commit. Nothing here gates (the doc comment cites D3): timing is a report, not a verdict. It follows the same rule as `scripts/mutation/baseline.ts`.

## Key elements
- `LIGHTHOUSE_BASELINE_PATH` is the path of the committed baseline JSON file, relative to the repo root (value `'lighthouse-baseline.json'`).
- `PROPOSED_BASELINE_PATH` is the path where the runner writes the proposed baseline next to its reports (value `'reports/lighthouse/lighthouse-baseline.json'`).
- `CaseMetrics` holds the medians for one case: `lcp`, `fcp`, `tbt`, `si`, `cls` (lower is better) and `performance` (0-100, higher is better).
- `BaselineEnvironment` records `lighthouseVersion`, `chromeVersion` and `benchmarkIndex`, because timings from different machines are not comparable.
- `LighthouseBaseline` is the committed file shape: `generatedAt`, `environment`, and `cases` keyed by `<module>/<name>`.
- `RatchetResult` is what `ratchet` returns: the new `baseline` plus the `added`, `improved` and `dropped` lists for the printed summary.
- `ratchet(current, measured, environment, declared, generatedAt)` applies one run to the recorded baseline:
  - It iterates only over `declared` ids that were actually measured.
  - A new id is added at its measured values.
  - For an existing id, each lower-is-better metric is replaced only if the new value is strictly smaller, and `performance` only if strictly larger. Regressions are ignored.
  - Recorded ids that are no longer declared are listed in `dropped` and omitted from the output.
  - The result always carries the new `environment` and `generatedAt`.
- `readBaseline(file?)` reads and parses the baseline JSON. It returns `undefined` if the file does not exist.

## Relationships
The neighbor files are the likely consumers of these exports, but only the specs are known to exercise this file. Their contents are not shown here.
- `tests/unit/scripts/lighthouse/baseline.spec.ts` is the unit test for this module.
- `scripts/lighthouse/run.ts`, `evaluate.ts`, `summary.ts`, `pull-baseline.ts` and `update-baseline.ts` are in the same Lighthouse toolchain and graph-adjacent. The path constants, types and functions here are the natural shared surface for them, but this file does not show how they use it.
- `tests/unit/scripts/lighthouse/evaluate.spec.ts` is related through `evaluate.ts`.

## Notes
- A case that was measured but is not in `declared` is skipped, so it is not added. A declared case that was not measured is also left out of the new baseline, and it is not reported as `dropped`.
- `readBaseline` does no validation: malformed JSON throws, and the shape is a type cast.
- `ratchet` does not compare `environment`. It always overwrites it with the current run's environment, even if the machine differs.
=======
Defines the committed Lighthouse timing baseline and the "ratchet" that updates it. A number is recorded only when it improves, a new case is recorded at its first measurement, and raising a number is a manual commit. Nothing here gates a build: timing is a report, so forks inherit numbers, not a verdict.

## Key elements
- `LIGHTHOUSE_BASELINE_PATH`: `'lighthouse-baseline.json'`, the location of the committed baseline, relative to the repo root.
- `PROPOSED_BASELINE_PATH`: `'reports/lighthouse/lighthouse-baseline.json'`, where the runner writes the proposed baseline next to its reports.
- `CaseMetrics`: the medians for one case: `lcp`, `fcp`, `tbt`, `si`, `cls` and `performance` (a 0-100 score).
- `BaselineEnvironment`: the machine that took the numbers: `lighthouseVersion`, `chromeVersion` and `benchmarkIndex`.
- `LighthouseBaseline`: the file shape: `generatedAt`, `environment`, and `cases` keyed by `<module>/<name>`.
- `RatchetResult`: the return type of `ratchet`: `baseline` plus the `added`, `improved` (as `case.metric`) and `dropped` lists, used for the printed summary.
- `ratchet(current, measured, environment, declared, generatedAt)`: builds the next baseline.
  - It only iterates over `declared` case ids and skips any with no measurement.
  - A case with no previous entry is added as measured.
  - For an existing case, `lcp`, `fcp`, `tbt`, `si` and `cls` are lowered when the new value is smaller. `performance` is raised when it is higher. Regressions are ignored.
  - Ids that were in the previous baseline but are no longer declared are reported as `dropped` and left out of the new baseline.
- `readBaseline(file?)`: parses the baseline JSON. It returns `undefined` if the file doesn't exist.

## Relationships
The neighbor list gives no import edges, and this file imports only `node:fs`. The pull, evaluate, run, summary and update scripts sit next to this file in the dependency graph. Judging by the file's own docs, the runner is what writes the proposed baseline to `PROPOSED_BASELINE_PATH`. `tests/unit/scripts/lighthouse/baseline.spec.ts` is the unit test for this module. The other neighbors are not visible from this file's content.

## Notes
- `environment` and `generatedAt` are always replaced with the current run's values, even when no metric improved. Per-case numbers are never replaced by a worse one.
- `ratchet` returns data only. It does not write files.
- `readBaseline` does not validate the JSON. It casts the parsed result to `LighthouseBaseline` and throws on invalid JSON.
- The `environment` field exists because timings from different machines are not comparable. `ratchet` itself does no environment comparison.
>>>>>>> core
