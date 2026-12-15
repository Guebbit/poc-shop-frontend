---
source: scripts/mutation/baseline.ts
generated_at: 2026-12-14T09:45:58.611952+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/baseline.ts

## Purpose
Implements the per-file mutation-score ratchet. Stryker's thresholds (`high`/`low`/`break`) are global, so a strong file can hide a weak one in the pooled average. This module records each file's score in a committed baseline JSON file and compares later runs against it, so a drop fails the check, an improvement is locked in, and a new file gets an explicit entry (even `0`). It only reads and writes data and builds messages. It has no CLI of its own.

## Key elements
- `MUTATION_REPORT_PATH` (`reports/mutation/mutation.json`, a generated Stryker report) and `MUTATION_BASELINE_PATH` (`mutation-baseline.json`, the committed baseline at the repo root): file locations.
- `SCORE_TOLERANCE` (`1`): the allowed drop below baseline before a file counts as regressed. It is a measurement error bar for timeout-vs-survivor races on loaded machines, not slack.
- `scoresFromReport(report)`: turns a Stryker JSON report into per-file scores (percent, two decimals).
  - `Killed` and `Timeout` count as killed.
  - `RuntimeError`, `CompileError` and `Ignored` are excluded from the denominator.
  - A file with no viable mutants scores `100`.
- `readReport(root)`: reads and scores the report, and throws a helpful error if it is missing.
- `readBaseline(root)`: returns the committed baseline, or `undefined` if none exists.
- `writeBaseline(baseline, root)`: writes JSON with 4-space indent and a trailing newline.
- `compareToBaseline(current, baseline)`: returns a sorted `FileComparison[]` with verdicts `held | improved | regressed | new | removed`.
- `missingFromReport(current, baseline)`: lists baseline files absent from the report. This is used to refuse recording a partial run.
- `nextBaseline(current, baseline)`: builds the baseline to commit. Each file's score is the max of old and new, and `generatedAt` is refreshed.
- `formatUnrecorded(comparisons)`: message for `new` files with no baseline entry. It returns `''` if there are none.
- `formatRegressions(comparisons)`: message for `regressed` files, pointing to the generated HTML report under `reports/mutation/`. It returns `''` if there are none. The visible source cuts off partway through this function.
- Types: `MutationBaseline`, `FileVerdict`, `FileComparison`.

## Relationships
- The neighbors `check-baseline.ts`, `pull-report.ts` and `run-tests.ts` sit in the same `scripts/mutation/` directory. This file is the shared library they draw on for report reading, comparison, baseline writing and message formatting. The visible content does not show exactly which of them imports which function.
- `tests/unit/scripts/mutation/baseline.spec.ts` is the unit test for these exports.
- `docs/reference/root.md` is a documentation neighbor. The file's content does not show how it relates.
- Its messages reference `npm run test:mutation` and `npm run test:mutation:baseline`, and the `json` reporter in the Stryker configuration, which produces the report this file reads.
- `src/ui/organisms/FormCard.vue` is a graph neighbor, but nothing in the visible content shows an interaction.

## Notes
- **Ratchet asymmetry:** nothing lowers a baseline automatically. A regressed file keeps its old, higher value in `nextBaseline`, so it stays failing until it is fixed. Lowering a baseline is a manual decision made in a commit with a reason.
- **Partial runs:** `stryker run --mutate <one file>` yields a report containing only that file. Recording it would erase the other files' baselines, so `missingFromReport` exists to refuse it. Running a partial mutation is fine. Recording one is not.
- **Re-baselining:** changing the `mutate` scope changes the measured population. The sanctioned approach is `--update` in the same commit as the scope change. Any other baseline rewrite should be questioned in review.
- **`new` is not success:** a file with no entry is reported by `formatUnrecorded` rather than passing silently. A plain check should not let it pass unremarked, and `--update` is how it is recorded.
- **`removed` files** are reported, not treated as errors.
- **Backend copy:** the backend has its own copy with a second `MUTATION_PROFILES` scope, and nothing compares the two. Diff them by hand when changing this one.
