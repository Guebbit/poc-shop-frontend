---
source: scripts/mutation/baseline.ts
generated_at: 2026-12-19T10:54:53.652397+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/baseline.ts

## Purpose
Implements a per-file mutation-score ratchet on top of Stryker. Stryker's thresholds are global (`high`/`low`/`break`), so a strong file can hide a weak one in the average. This module records each file's score in a committed baseline JSON file and compares later runs against it. A drop fails the check, an improvement is locked in, and a new file gets an explicit entry, including `0`.

## Key elements
- `MUTATION_REPORT_PATH` (`reports/mutation/mutation.json`) and `MUTATION_BASELINE_PATH` (`mutation-baseline.json`): path constants, relative to the repo root. These are generated or committed artifacts, not source files documented here.
- `SCORE_TOLERANCE` (`1`): the number of points a file may fall below its baseline before it counts as regressed. It is a measurement error bar for timeout-vs-survivor races on loaded machines, not slack.
- Types: `MutationBaseline` (`generatedAt` plus per-file `files` scores), `FileVerdict` (`held | improved | regressed | new | removed`), `FileComparison`.
- `scoresFromReport(report)`: converts a Stryker JSON report to per-file percentages with two decimals.
  - `Killed` and `Timeout` count as killed.
  - `RuntimeError`, `CompileError` and `Ignored` are excluded from the denominator.
  - A file with no viable mutants scores `100`.
- `readReport(root)`: reads and scores the Stryker report. It throws a helpful error if the report is missing.
- `readBaseline(root)`: returns the committed baseline, or `undefined` if there isn't one.
- `writeBaseline(baseline, root)`: writes 4-space-indented JSON with a trailing newline.
- `compareToBaseline(current, baseline?)`: produces a sorted `FileComparison[]` over the union of baseline and current files.
- `missingFromReport(current, baseline?)`: lists baseline files absent from the report, which marks a partial run.
- `nextBaseline(current, baseline?)`: builds the baseline to commit. Each file takes `max(old, new)`, so scores only go up.
- `formatUnrecorded(comparisons)`: message for `new` files. It returns an empty string when there are none.
- `formatRegressions(comparisons)`: message for `regressed` files, pointing to the generated HTML mutation report. The visible source is cut off partway through this function.

## Relationships
The neighbor files' sources are not visible here. Only these links follow from this file's content:
- Its exports are the shared logic for the sibling `scripts/mutation/*` scripts (`check-baseline.ts`, `pull-report.ts`, `run-diff.ts`, `run-tests.ts`) and for `tests/unit/scripts/mutation/baseline.spec.ts`. The header comments mention a `--update` flag and an `npm run test:mutation:baseline` script, but the visible source doesn't show which file handles them.
- It reads the report that Stryker's JSON reporter writes.
- The header says the backend has its own copy of this file. Nothing compares the two, so `diff` them by hand when you change one.

## Notes
- Nothing here lowers a baseline automatically. Lowering one is a deliberate human decision made in a commit.
- A `regressed` file keeps its old, higher value in `nextBaseline`, so it stays failing until it is genuinely fixed.
- Refuse to record partial runs. A report from a single-file Stryker run lacks the other files, and recording it would wipe them from the baseline. Check `missingFromReport` first.
- `removed` files are reported but are not an error, because a file leaving the `mutate` scope shouldn't pass unnoticed.
- `new` files are not treated as success. They should be recorded deliberately in the same commit that adds them to `mutate`.
- Re-baselining (`--update`) belongs in the same commit as any change to `mutate`, because that changes the population being measured. An unexplained rewrite at any other time should be questioned in review.
