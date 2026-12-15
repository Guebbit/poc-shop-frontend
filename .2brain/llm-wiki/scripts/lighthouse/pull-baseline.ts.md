---
source: scripts/lighthouse/pull-baseline.ts
generated_at: 2026-12-14T09:44:21.629423+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/pull-baseline.ts

## Purpose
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
