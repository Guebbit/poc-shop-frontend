---
source: scripts/testing/github-artifacts.ts
source_sha256: f938cc63d8c248922e4c34cb014f22c62468e7a7aff847d71456bf3a17e5d70b
context_sha256: cb72faeca59d52b3cf96b814d13fef0071db072a0e28471f9d1b36c267e93637
generated_at: 2026-12-14T09:48:05.839759+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/github-artifacts.ts

## Purpose
Decides which uploaded GitHub Actions artifact a `pull-*` script should download: the newest, unexpired artifact of a given name from a run on `main`. It is shared by the mutation report and the Lighthouse baseline. The file is pure logic with no GitHub calls or file writes.

## Key elements
- `ARTIFACT_BRANCH` — constant `'main'`. Only runs on this branch count, because they measured the code this checkout compares against.
- `GitHubArtifact` — interface for the fields read from GitHub's "list artifacts for a repository" response:
  - `name`
  - `expired`
  - `created_at` (ISO-8601)
  - `workflow_run.id` (the id `gh run download` takes)
  - `workflow_run.head_branch`
- `newestArtifact(artifacts, name)` — keeps artifacts whose `name` matches, that are not `expired`, and whose run's `head_branch` is `ARTIFACT_BRANCH`. It sorts them newest first by `created_at` and returns the first, or `undefined` if none qualify. Input order doesn't matter, and the input array isn't mutated (`toSorted`).

## Relationships
- `scripts/testing/pull-artifact.ts` — does the actual GitHub API calls and file writes, and uses this module to choose which artifact to fetch.
- `tests/unit/scripts/testing/github-artifacts.spec.ts` — unit tests for this module.

## Notes
- Expired artifacts still appear in GitHub's listing but can't be downloaded, so they are filtered out.
- Recency is compared with `localeCompare` on the ISO-8601 `created_at` strings, not parsed dates.
