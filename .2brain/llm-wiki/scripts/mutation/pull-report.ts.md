---
source: scripts/mutation/pull-report.ts
source_sha256: d598e840398fbfed0d9727cae5e69c794e0c9a9aab0f78ff898a45822f3ecd19
context_sha256: c54e3a562da52d5013a1f6c09a3a5bc46ad32e947fa713f2234c344ffaef1a89
generated_at: 2026-12-19T10:55:45.741428+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/pull-report.ts

## Purpose
CLI script (`npm run test:mutation:pull`) that downloads the newest mutation-testing sweep's report from GitHub and records a fresh mutation baseline from it. The report is the single source, and the baseline is derived from it exactly as the sweep does in CI, so the two can't disagree. It requires the GitHub CLI to be logged in (`gh auth login`).

## Key elements
- `REPORT_ARTIFACT`: the artifact name. It is `mutation-report` by default, or `mutation-report-core` when `--core` is in `process.argv`.
- `REPORT_DIRECTORY`: the directory of `MUTATION_REPORT_PATH`. This is where a local run writes its report, so pulled files go to the same place.
- `recordBaseline()`: runs `npx tsx scripts/mutation/check-baseline.ts --update` with inherited stdio. It returns the exit status, or `2` if there is none. Exit code 1 means the sweep measured a file below its baseline.
- Top-level `pullArtifact(...)` call: pulls the report's JSON file and its `index.html` page from the artifact into `REPORT_DIRECTORY`. On success it sets `process.exitCode` to `recordBaseline()`'s result and prints a reminder to review the baseline's git diff and commit it. On error it logs `[mutation-pull] <message>` and sets exit code 1.

## Relationships
- `scripts/testing/pull-artifact.ts`: provides `pullArtifact`, which does the artifact download. It is called with the artifact name, the file-to-target mappings, and the `'mutation-pull'` log label.
- `scripts/mutation/baseline.ts`: provides `MUTATION_REPORT_PATH`, which fixes where the report and page are written.

## Notes
- Both sweeps run on the default branch, so the artifact name is the only thing that tells them apart. Run `--core` from a `core` checkout so the baseline record lands in core's baseline.
- The baseline is not committed automatically. Review the diff and commit it yourself.
- The exit code is 1 if no sweep has uploaded a report yet or GitHub can't be reached. It is also 1 if the ratchet finds a file below its baseline.
- The file's header comment points to the "the-sweep-holds-no-write-access" section of the project's mutation-testing docs for further background.
