---
source: scripts/lighthouse/pull-baseline.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:44:21.629423+00:00
=======
generated_at: 2026-12-19T06:03:56.252279+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/pull-baseline.ts

## Purpose
<<<<<<< HEAD
A CLI script (run via `npm run test:lighthouse:pull`) that downloads the baseline proposed by the nightly Lighthouse run and writes it over the existing Lighthouse baseline file. The nightly job has no write access, so it uploads the proposed baseline as a GitHub Actions artifact. This script lets a developer fetch it, review the diff, and commit it normally. It requires the GitHub CLI to be installed and logged in (`gh auth login`).

## Key elements
- `BASELINE_ARTIFACT` (`'lighthouse-baseline'`): the artifact name that `lighthouse.yml` uploads.
- The top-level `pullArtifact(...)` call: requests the artifact and maps the `lighthouse-baseline.json` entry inside it to `LIGHTHOUSE_BASELINE_PATH`. It passes `'lighthouse-pull'` as the second argument, which is also the prefix on the script's log lines.
- Success handler: prints a reminder to review the change with `git diff` and commit it.
- Failure handler: prints the error message (or the stringified value if it isn't an `Error`) and sets `process.exitCode = 1`.

## Relationships
- `./baseline`: supplies `LIGHTHOUSE_BASELINE_PATH`, the destination the artifact file is written to.
- `../testing/pull-artifact`: supplies `pullArtifact`, which does the artifact download. This script only configures it (artifact name and file mapping) and handles the outcome.

## Notes
- It exits 1 when no run has uploaded a baseline yet or GitHub cannot be reached.
- It overwrites the baseline file in place and does not commit anything. Review the change with `git diff` first.
- The file's header comment points to a "baseline-and-ratchet" section of the Lighthouse build docs for further background.
=======
A small CLI script (`npm run test:lighthouse:pull`) that downloads the baseline proposed by the nightly Lighthouse run. The nightly job has no write access, so it uploads the proposed baseline as a GitHub artifact. This script fetches that artifact and writes it over the baseline JSON file (`lighthouse-baseline.json`), so a developer can review the diff and commit it.

## Key elements
- `BASELINE_ARTIFACT` (`'lighthouse-baseline'`): the name of the artifact uploaded by `lighthouse.yml`.
- Top-level `pullArtifact(...)` call: requests the artifact and maps the `lighthouse-baseline.json` entry inside it to `LIGHTHOUSE_BASELINE_PATH`. It uses the log prefix `lighthouse-pull`.
- Success handler: prints a reminder to review with `git diff` and commit.
- Error handler: prints the error message with the `[lighthouse-pull]` prefix and sets `process.exitCode = 1`.

## Relationships
- `scripts/testing/pull-artifact.ts`: provides `pullArtifact`, which does the actual artifact download. This script only supplies the artifact name, the file mapping and the log prefix.
- `scripts/lighthouse/baseline.ts`: provides `LIGHTHOUSE_BASELINE_PATH`, the destination the artifact file is written to.

## Notes
- Requires the GitHub CLI, logged in with `gh auth login`.
- Exits with code 1 when no run has uploaded a baseline yet, or when GitHub cannot be reached.
- The script overwrites the baseline file but does not commit it. The review and commit are manual.
- The file header points to the "baseline-and-ratchet" section of the Lighthouse build docs for background.
>>>>>>> core
