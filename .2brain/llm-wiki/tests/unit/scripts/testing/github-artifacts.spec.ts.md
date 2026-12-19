---
source: tests/unit/scripts/testing/github-artifacts.spec.ts
source_sha256: 20c1936e7a0d7c0a8525b7431fbd4321798c39934268f07a2ece5be6952356d7
context_sha256: 90b2f6fbaf5a6a2bfc7651c015d5903c4486e7fcccc6dae55dee874b4346d2eb
<<<<<<< HEAD
generated_at: 2026-12-14T15:07:07.862345+00:00
=======
generated_at: 2026-12-19T06:46:11.126458+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/testing/github-artifacts.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Unit tests for `newestArtifact` from `scripts/testing/github-artifacts.ts`, which decides which uploaded GitHub artifact a `pull-*` script should download. The tests run against synthetic artifact lists and never touch GitHub. The download half (`scripts/testing/pull-artifact.ts`) is only a thin wrapper over the GitHub CLI.

## Key elements
- `REPORT_ARTIFACT` — the name (`'mutation-report'`) that most cases ask for.
- `newestReport(artifacts)` — helper that calls `newestArtifact(artifacts, REPORT_ARTIFACT)`.
- `artifact(runId, createdAt, overrides)` — builds a `GitHubArtifact` that defaults to name `mutation-report`, not expired, and `workflow_run.head_branch` `'main'`. Overrides can set `name`, `expired`, and `branch`. The `runId` identifies each artifact in the assertions.
- Test cases for `newestReport`:
  - Picks the newest `created_at` whatever order the list comes in.
  - Skips expired artifacts.
  - Skips artifacts from runs on other branches.
  - Skips artifacts with a different name.
  - Expects an empty list to give `toBeUndefined()`.
- Test case for `newestArtifact` with a different name: asking for `'mutation-report-core'` returns the core artifact even when a newer `mutation-report` exists.
>>>>>>> core

## Relationships
- Imports `newestArtifact` and the `GitHubArtifact` type from `scripts/testing/github-artifacts.ts`, the only module under test.

## Notes
<<<<<<< HEAD
- Each skip case pairs one valid older `main` artifact (run 1) with a newer disqualified one (run 2), so the assertion on `workflow_run.id` being `1` proves the filter ran and not just the date ordering.
- The `main` branch restriction is implied by the `artifact` helper's default branch and the "another branch" case. The spec does not show how `newestArtifact` itself defines this.
=======
- Selection is by exact artifact name, newest `created_at` first, among non-expired artifacts from `main`. The branch filter exists because other branches' scores belong to that branch's code.
- When nothing qualifies, the tests expect no artifact (`toBeUndefined()`).
- Branch `'main'` is the default in the `artifact` helper. The spec does not show whether `newestArtifact` hardcodes `main` or takes it as a parameter.
- `scripts/testing/pull-artifact.ts` is mentioned in the header comment only. The spec does not import it.
>>>>>>> core
