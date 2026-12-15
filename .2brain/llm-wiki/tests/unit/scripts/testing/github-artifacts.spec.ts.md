---
source: tests/unit/scripts/testing/github-artifacts.spec.ts
source_sha256: aa8ed33c430da013f7a3f88867ad63c1eff8ec1e01eef2332e9fe7bcd3d5a310
context_sha256: 90b2f6fbaf5a6a2bfc7651c015d5903c4486e7fcccc6dae55dee874b4346d2eb
generated_at: 2026-12-14T15:07:07.862345+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/testing/github-artifacts.spec.ts

## Purpose
Unit tests for `newestArtifact` from `scripts/testing/github-artifacts.ts`, which decides which uploaded GitHub artifact a `pull-*` script should download. The tests run against synthetic artifact lists and never contact GitHub. The download half is described in the header comment as a thin GitHub CLI wrapper, so the selection logic is tested separately here.

## Key elements
- `REPORT_ARTIFACT` — the artifact name (`'mutation-report'`) that every case asks for.
- `newestReport(artifacts)` — helper that calls `newestArtifact(artifacts, REPORT_ARTIFACT)`.
- `artifact(runId, createdAt, overrides)` — factory for a `GitHubArtifact`. It defaults to the report name, `expired: false`, and `workflow_run.head_branch` of `main`. `overrides` can set `name`, `expired` or `branch`. `runId` is how the cases tell artifacts apart.
- Test cases, in `describe('newestReport')`:
  - Returns the newest `created_at`, regardless of list order.
  - Skips expired artifacts, which can no longer be downloaded.
  - Skips artifacts from runs on a branch other than `main`, since their scores belong to that branch's code.
  - Skips artifacts with a different name (e.g. `lighthouse-baseline`).
  - Expects a nullish result (`toBeUndefined`) for an empty list, meaning no sweep has uploaded one yet.

## Relationships
- Imports `newestArtifact` and the `GitHubArtifact` type from `scripts/testing/github-artifacts.ts`, the only module under test.

## Notes
- Each skip case pairs one valid older `main` artifact (run 1) with a newer disqualified one (run 2), so the assertion on `workflow_run.id` being `1` proves the filter ran and not just the date ordering.
- The `main` branch restriction is implied by the `artifact` helper's default branch and the "another branch" case. The spec does not show how `newestArtifact` itself defines this.
