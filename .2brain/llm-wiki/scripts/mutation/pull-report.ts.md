---
source: scripts/mutation/pull-report.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:46:33.154110+00:00
=======
generated_at: 2026-12-19T06:05:56.632887+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/pull-report.ts

## Purpose
<<<<<<< HEAD
CLI script behind `npm run test:mutation:pull`. It downloads the newest nightly mutation-testing report from GitHub, writes it where a local run would write it, and then records the mutation baseline from that report. The baseline is derived from the report, as in CI, so the two cannot disagree. Requires the GitHub CLI to be logged in (`gh auth login`).

## Key elements
- `REPORT_ARTIFACT` (`'mutation-report'`): name of the artifact the nightly uploads, which is its whole `reports/mutation/` folder.
- `REPORT_DIRECTORY`: the directory of `MUTATION_REPORT_PATH`. Pulled files go to the same place a local run writes them.
- `recordBaseline()`: runs `npx tsx scripts/mutation/check-baseline.ts --update` with inherited stdio. It returns the exit code, or 2 if there is no status. An exit code of 1 means the nightly measured a file below its baseline.
- Top-level `pullArtifact(...)` call: fetches the report's `mutation.json` and `index.html` from the artifact into `REPORT_DIRECTORY`. On success it sets `process.exitCode` to `recordBaseline()`'s result and prints a reminder to review the baseline's diff (`git diff mutation-baseline.json`) and commit it. On failure it logs `[mutation-pull] <message>` and sets exit code 1.

## Relationships
- `scripts/testing/pull-artifact.ts`: provides `pullArtifact`, which does the artifact download. This file passes it the artifact name, the file mappings and the `'mutation-pull'` log prefix.
- `scripts/mutation/baseline.ts`: provides `MUTATION_REPORT_PATH`, which determines where the pulled files are written.

## Notes
- Exit code 1 has two sources. Either no run has uploaded a report yet or GitHub is unreachable, or the ratchet found a file below its baseline.
- The baseline is not committed automatically. The script only prints a reminder to review the diff and commit it.
- The file's header comment points to a doc anchor, `the-nightly-holds-no-write-access`, for why the nightly cannot write the baseline itself.
=======
CLI script behind `npm run test:mutation:pull`. It downloads the newest mutation-testing sweep's report from GitHub into the same place a local run writes it. It then records the mutation baseline from that report. The report is the single source and the baseline is derived from it, as in CI, so the two can't disagree. After it runs, you review the baseline diff and commit it. It needs the GitHub CLI, logged in with `gh auth login`.

## Key elements
- `REPORT_ARTIFACT`: the artifact name. It is `mutation-report` by default, or `mutation-report-core` when `--core` is in `process.argv`.
- `REPORT_DIRECTORY`: the directory of `MUTATION_REPORT_PATH`. Pulled files are written here.
- `recordBaseline()`: runs `npx tsx scripts/mutation/check-baseline.ts --update` with inherited stdio. It returns the exit status, or `2` if there is none. Per its doc comment, exit code 1 means the sweep measured a file below its baseline.
- Main flow: calls `pullArtifact` for the report's `mutation.json` and `index.html` files, using log prefix `mutation-pull`. On success it sets `process.exitCode` to the `recordBaseline()` result and prints a reminder to run `git diff` on the baseline file and commit. On error it logs `[mutation-pull] <message>` and sets exit code 1.

## Relationships
- `scripts/testing/pull-artifact.ts`: provides `pullArtifact`, which does the artifact download. This script gives it the artifact name and the file-to-target mapping.
- `scripts/mutation/baseline.ts`: provides `MUTATION_REPORT_PATH`, which fixes where the report and page are written.

## Notes
- `--core` selects core's sweep. Both sweeps run on the default branch, so only the artifact name tells them apart. Run it from a `core` checkout so the baseline record lands in core's baseline.
- The baseline update is done by a separate script run as a subprocess (`check-baseline.ts`), not imported.
- Exit code 1 comes from a failed pull (no report uploaded yet, or GitHub unreachable). It also comes from the baseline ratchet when a file falls below its baseline.
- The baseline is recorded only if the pull succeeds.
- The file's header comment points to a mutation-testing doc section named "the-sweep-holds-no-write-access" for further background.
>>>>>>> core
