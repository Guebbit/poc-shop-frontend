---
source: tests/unit/scripts/mutation/baseline.spec.ts
generated_at: 2026-12-14T15:05:38.127704+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/baseline.spec.ts

## Purpose
Vitest unit tests for `scripts/mutation/baseline.ts`, the per-file mutation-score ratchet. The ratchet is a gate, so its logic is pinned against synthetic Stryker-shaped reports, with no real mutation run. The core property under test: improvements move the baseline up, and regressions never move it down.

## Key elements
- **Fixture helpers**: `report(...)` builds a Stryker-shaped report from `[file, statuses]` tuples. `scores(...)` builds a score map. `baselineOf(...)` builds a `MutationBaseline` with a fixed `generatedAt`. Tuples are used instead of object literals because file-path keys trip the naming-convention lint rule. The constants `FILE`, `OTHER`, `NEWCOMER` and `GONE` name the paths used throughout.
- **`scoresFromReport` tests**:
  - Score is killed mutants as a percentage of viable ones.
  - `Timeout` counts as killed.
  - Non-viable statuses (`CompileError`, `RuntimeError`, `Ignored`) are excluded from the denominator.
  - A file with no viable mutants scores 100.
  - An all-survived file scores 0 and is not omitted.
  - Files are scored independently.
- **`compareToBaseline` tests**:
  - Verdicts are `regressed`, `improved`, `held`, `new` and `removed`.
  - A drop of exactly `SCORE_TOLERANCE` is not a regression.
  - With no baseline, every file is `new`.
  - A `new` comparison has the shape `{file, current, verdict}`.
- **`nextBaseline` tests (the ratchet)**:
  - Improvements are recorded.
  - A regressed file keeps the higher baseline value.
  - New files are recorded at their first score, including 0.
  - Files no longer mutated are dropped.
  - Repeated runs are monotonic.
  - `generatedAt` is a parseable timestamp.
- **`formatRegressions` tests**: the output is `''` when nothing regressed. Otherwise it names the file, both scores formatted to two decimals (`90.00`, `40.00`), a pointer to the mutation HTML report (the test asserts the message contains the string `reports/mutation/index.html`), and the `test:mutation:baseline` escape hatch.
- **`formatUnrecorded` tests**: the output is `''` when every file has a baseline entry. Otherwise it names the new file, its score and the `test:mutation:baseline` escape hatch.
- **`missingFromReport` tests (the partial-run guard)**:
  - It lists baseline files absent from the report.
  - It returns `[]` when the report covers the whole baseline, covers more than the baseline, or there is no baseline.

## Relationships
Imports `SCORE_TOLERANCE`, `compareToBaseline`, `missingFromReport`, `formatRegressions`, `formatUnrecorded`, `nextBaseline`, `scoresFromReport` and the `MutationBaseline` type from `scripts/mutation/baseline.ts`, and tests them directly. This is the only dependency.

## Notes
- `missingFromReport` exists so that a partial run (e.g. `stryker run --mutate <one file>`) cannot be recorded. Recording one would drop every other file from the baseline. The next full run would then re-record current scores, which launders any regression in between. Running a partial mutation is allowed. Recording one is what gets refused.
- The tolerance is described as an error bar for the timeout/survivor race on machine load, not slack.
- A missing baseline entry is treated as a failure to report, not a pass. `formatUnrecorded` points at the escape hatch so a genuine addition is not stuck failing.
