---
source: tests/unit/scripts/testing/github-artifacts.spec.ts
source_sha256: 20c1936e7a0d7c0a8525b7431fbd4321798c39934268f07a2ece5be6952356d7
context_sha256: 90b2f6fbaf5a6a2bfc7651c015d5903c4486e7fcccc6dae55dee874b4346d2eb
generated_at: 2026-12-19T12:31:02.044546+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/testing/github-artifacts.spec.ts

## Purpose
Unit tests for `newestArtifact` from `scripts/testing/github-artifacts.ts`, which decides which uploaded GitHub artifact a `pull-*` script should download. The tests use synthetic artifact lists and never touch GitHub.

## Key elements
- `REPORT_ARTIFACT` is the artifact name used in most cases (`'mutation-report'`).
- `newestReport(artifacts)` is a helper that calls `newestArtifact(artifacts, REPORT_ARTIFACT)`.
- `artifact(runId, createdAt, overrides)` is a factory that builds a `GitHubArtifact`. It defaults to the name `mutation-report`, `expired: false` and the `main` branch. `overrides` can change `name`, `expired` and `branch`. `branch` maps to `workflow_run.head_branch`, and `runId` maps to `workflow_run.id`, which is how the tests tell artifacts apart.
- `describe('newestReport')` has these cases:
  - It picks the newest `created_at`, whatever order the list is in.
  - It skips expired artifacts.
  - It skips artifacts from runs on other branches.
  - It skips artifacts with a different name.
  - It expects an empty list to give an undefined result (`toBeUndefined`).
- `describe('newestArtifact for core')` checks that asking for `'mutation-report-core'` returns the core artifact even when a newer `mutation-report` artifact exists.

## Relationships
- It imports `newestArtifact` and the `GitHubArtifact` type from `scripts/testing/github-artifacts.ts`, which is the only module under test.

## Notes
- The branch filter is exercised only against `main`, the factory default. The test comment says another branch's scores belong to that branch's code.
- Expired artifacts are skipped because they can no longer be downloaded.
- Results are compared by `workflow_run.id`.
