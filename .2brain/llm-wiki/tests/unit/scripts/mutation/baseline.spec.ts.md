---
source: tests/unit/scripts/mutation/baseline.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:05:38.127704+00:00
=======
generated_at: 2026-12-19T06:45:28.428729+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/mutation/baseline.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `scripts/mutation/baseline.ts`, the per-file mutation-score ratchet. The ratchet is a gate, so its logic is pinned against synthetic Stryker-shaped reports, with no real mutation run. The core property under test: improvements move the baseline up, and regressions never move it down.

## Key elements
- **Fixture helpers**: `report(...)` builds a Stryker-shaped report from `[file, statuses]` tuples. `scores(...)` builds a score map. `baselineOf(...)` builds a `MutationBaseline` with a fixed `generatedAt`. Tuples are used instead of object literals because file-path keys trip the naming-convention lint rule. The constants `FILE`, `OTHER`, `NEWCOMER` and `GONE` name the paths used throughout.
- **`scoresFromReport` tests**:
=======
Unit tests for `scripts/mutation/baseline.ts`, the per-file mutation-score ratchet used as a gate. The tests pin its core asymmetry: improvements move the baseline up, regressions never move it down. They run against synthetic Stryker-shaped reports, so no real mutation run is needed.

## Key elements
- **Fixture helpers** — `report(...[file, statuses])`, `scores(...[file, score])` and `baselineOf(...[file, score])` build fixtures from tuples. Tuples avoid file-path object keys, which trip the naming-convention lint rule. `baselineOf` stamps a fixed `generatedAt`.
- **Path constants** — `FILE`, `OTHER`, `NEWCOMER` (measured but not in the baseline) and `GONE` (in the baseline but no longer measured).
- **`scoresFromReport`**
>>>>>>> core
  - Score is killed mutants as a percentage of viable ones.
  - `Timeout` counts as killed.
  - Non-viable statuses (`CompileError`, `RuntimeError`, `Ignored`) are excluded from the denominator.
  - A file with no viable mutants scores 100.
<<<<<<< HEAD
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
=======
  - An all-survived file scores an explicit 0.
  - Each file is scored independently.
- **`compareToBaseline`** — Verdicts are `regressed`, `improved`, `held`, `new` and `removed`.
  - A drop within `SCORE_TOLERANCE` is not a regression.
  - With no baseline, every file is `new`.
  - A file that left scope is reported as `removed`.
- **`nextBaseline`** — the ratchet.
  - It records improvements.
  - It keeps the higher value on a regression.
  - It records new files at their first score, including 0.
  - It drops files no longer mutated.
  - It stays monotonic across repeated runs.
  - It stamps a parseable `generatedAt`.
- **`formatRegressions`** — Returns `''` when nothing regressed. Otherwise the message names the file, both scores (formatted `90.00`) and the mutation HTML report path (`reports/mutation/index.html`, a generated output path asserted as a string), and mentions the `test:mutation:baseline` escape hatch.
- **`formatUnrecorded`** — Returns `''` when every file has a baseline entry. Otherwise it names new files with their scores and mentions `test:mutation:baseline`.
- **`missingFromReport`** — the partial-run guard.
  - It lists baseline files the report omits.
  - It returns `[]` for a full report.
  - It returns `[]` when the report covers more than the baseline.
  - It returns `[]` when there is no baseline.

## Relationships
- Imports `SCORE_TOLERANCE`, `compareToBaseline`, `missingFromReport`, `formatRegressions`, `formatUnrecorded`, `nextBaseline`, `scoresFromReport` and the `MutationBaseline` type from `scripts/mutation/baseline.ts`. That module is the only code under test.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a neighbor in the graph. Nothing in this file references it.

## Notes
- Several cases are justified in comments:
  - The tolerance is a measurement error bar for the timeout/survivor race, not slack.
  - A file with no viable mutants scores 100 so it doesn't sit at 0 forever.
  - Removed files must be reported because dropping a file from scope is a way to "fix" a weak file.
- The guard exists because a partial run (`stryker run --mutate <one file>`) would otherwise rebuild the baseline from only those keys. The next full run would then re-record current scores and launder any regression in between. Running a partial mutation is fine. Recording one is what gets refused.
- A report that covers more than the baseline is not blocked. The extra files arrive as `new`.
>>>>>>> core
