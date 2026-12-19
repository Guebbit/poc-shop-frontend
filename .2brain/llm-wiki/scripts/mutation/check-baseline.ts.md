---
source: scripts/mutation/check-baseline.ts
source_sha256: 58719b23bb2fc8a77f01ddfe02e1174c3232ba10e70833305cfeb026ef70bf5f
context_sha256: 04bc6b0817d9512788363332c31c549ec9a2c3c148c4d5815ac9445ef18302d5
generated_at: 2026-12-19T10:55:07.794120+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/check-baseline.ts

## Purpose
A CLI for the per-file mutation-testing ratchet. It reads the last Stryker run's JSON report, compares each file's score to the committed baseline file, and exits non-zero if a file regressed. It doesn't run Stryker. Run `npm run test:mutation` first. That keeps the check cheap and lets CI split the run and the gate into separate steps.

Invocations:
- `npm run test:mutation:check` compares the last run to the baseline.
- `npm run test:mutation:baseline` passes `--update` and records new and improved files.
- `--diff` is for a pull request's partial run (`scripts/mutation/run-diff.ts`). A file with no baseline entry passes, but a regression still fails.

## Key elements
The file is a top-level script with no exports. It runs in this order:
- **Flags**: `update` (`--update`) and `diff` (`--diff`) are read from `process.argv`.
- **Report loading**: `readReport()` supplies `current`, the per-file scores. If it throws, the script prints the error and exits 2.
- **No baseline file**:
  - A plain check prints a notice and exits 0, and nothing is written.
  - With `--update`, it writes the first baseline with `nextBaseline(current)` and exits 0.
- **Partial-run guard**: if `--update` is set and `missingFromReport` finds baseline files absent from the report, it prints up to 5 examples and exits 1 without writing.
- **Verdict summary**: it counts `held`, `improved`, `new` and `removed` verdicts from `compareToBaseline`.
- **Output**: improved files and no-longer-mutated files are always printed. New files are printed as "recorded" only under `--update`.
- **Failure**: `formatRegressions` reports regressions. `formatUnrecorded` reports files with no baseline entry, and is skipped under `--update` or `--diff`. If either is non-empty, the script prints it and exits 1.
- **Success**: under `--update` it writes `nextBaseline(current, baseline)`. It then prints the summary line, which always ends in "0 regressed".

## Relationships
All logic comes from `./baseline` (`scripts/mutation/baseline.ts`):
- `readReport`, `readBaseline` and `writeBaseline` handle I/O.
- `compareToBaseline` and `missingFromReport` do the comparison.
- `nextBaseline` builds the data to write.
- `formatRegressions` and `formatUnrecorded` build the failure messages.
- `MUTATION_BASELINE_PATH` supplies the path used in messages.

This file only wires those pieces to the CLI flags and exit codes.

## Notes
- **Exit codes**: 0 is fine, including a plain check with no baseline. 1 means a regression, an unrecorded file (without `--update` or `--diff`), or a refused partial update. 2 means no report could be read.
- **First baseline is deliberate**: it is written only with `--update`. This stops a one-file `--mutate` run on a fresh clone from recording a baseline that every later full run would fail against.
- **Failing `--update`**: it still rewrites the baseline, but `nextBaseline` keeps the higher score. A regressed file therefore keeps its old baseline and keeps failing until it is fixed.
- **Visibility**: improvements are printed even on a passing run, so a silent pass can't be mistaken for a check that isn't running.
