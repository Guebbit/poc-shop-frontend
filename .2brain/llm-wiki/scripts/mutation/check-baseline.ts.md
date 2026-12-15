---
source: scripts/mutation/check-baseline.ts
source_sha256: 35225ff3bc7ceaf643c63a26956a440b265d3a9a667cf70d3490ff096802e4cc
context_sha256: 04bc6b0817d9512788363332c31c549ec9a2c3c148c4d5815ac9445ef18302d5
generated_at: 2026-12-14T09:46:11.484710+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/check-baseline.ts

## Purpose
CLI entry point for the per-file mutation-score ratchet. It reads the last Stryker JSON report and either checks it against the committed baseline or, with `--update`, records improvements and new files. It does not run Stryker itself, so the check is cheap and a CI job can run the mutation step and the gate step separately.

## Key elements
- **`--update` flag** (`process.argv`): switches from check-only to record mode.
- **Top-level script flow** (no exported functions):
  1. `readReport()` loads current per-file scores. If it throws, the script prints the error and exits 2.
  2. `readBaseline()` loads the baseline, and `compareToBaseline` gives each file a verdict: `held`, `improved`, `new` or `removed`.
  3. If there is no baseline, a plain check logs a message and exits 0 without writing. With `--update` it writes a first baseline via `nextBaseline(current)` and exits 0.
  4. `missingFromReport` guards against partial runs: with `--update`, if the report lacks files the baseline knows about, the script refuses, prints examples (up to 5) and exits 1.
  5. Improved and removed files are always logged. Under `--update`, new files are logged as recorded.
  6. `formatRegressions` and `formatUnrecorded` build the failure text. `formatUnrecorded` is skipped under `--update`.
  7. If either has content, the script exits 1. Under `--update` it first writes `nextBaseline(current, baseline)`.
  8. Otherwise it writes the updated baseline when `--update` is set, then prints a summary line (held, improved, new, removed, 0 regressed).

## Relationships
All logic comes from `./baseline` (`scripts/mutation/baseline.ts`): `compareToBaseline`, `missingFromReport`, `formatRegressions`, `formatUnrecorded`, `nextBaseline`, `readBaseline`, `readReport`, `writeBaseline` and `MUTATION_BASELINE_PATH`. This file handles argument parsing, console output and exit codes, and `baseline.ts` handles the data and comparison work.

## Notes
- Exit codes: 0 fine, 1 regression, unrecorded file or refused partial update, 2 no report to read.
- Without `--update`, a `new` file with no baseline entry fails the run through `formatUnrecorded`.
- A first baseline is only written on purpose (`--update`). This stops a one-file `--mutate` run on a fresh clone from creating a one-file baseline that later full runs would fail against.
- On a regressed `--update` run, the file is still rewritten, but `nextBaseline` keeps the higher score. The regressed file keeps its old baseline and the run still exits 1.
- Improvements are printed even on passing runs so the ratchet's progress is visible.
- Meant to be run via `npm run test:mutation:check` and `npm run test:mutation:baseline`, after `npm run test:mutation`.
