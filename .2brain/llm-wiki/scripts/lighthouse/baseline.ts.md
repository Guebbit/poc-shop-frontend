---
source: scripts/lighthouse/baseline.ts
generated_at: 2026-12-14T09:43:18.170338+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/baseline.ts

## Purpose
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
