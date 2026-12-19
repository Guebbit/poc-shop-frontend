---
source: scripts/testing/github-artifacts.ts
source_sha256: c90bf02fd87d9e46143b0275e6dc3daa4cc191e4f6c4633686d2a684b75b0194
context_sha256: cb72faeca59d52b3cf96b814d13fef0071db072a0e28471f9d1b36c267e93637
generated_at: 2026-12-19T10:57:03.050127+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/github-artifacts.ts

## Purpose
Decides which uploaded GitHub Actions artifact a `pull-*` script should download: the newest unexpired artifact of a given name, produced by a run on `main`. It is shared by the mutation report and the Lighthouse baseline. The module is pure. It does no GitHub calls or file writes.

## Key elements
- `ARTIFACT_BRANCH` is the constant `'main'`. Only runs on this branch count, because they measure the code this checkout is compared against.
- `GitHubArtifact` is an interface for the fields read from GitHub's "list artifacts for a repository" endpoint:
  - `name`
  - `expired`
  - `created_at` (ISO-8601)
  - `workflow_run.id` (what `gh run download` takes)
  - `workflow_run.head_branch`
- `newestArtifact(artifacts, name)` filters to artifacts with a matching `name`, `expired === false` and `workflow_run.head_branch === ARTIFACT_BRANCH`. It sorts them newest first by `created_at` and returns the first, or `undefined` if none match. The input order doesn't matter.

## Relationships
- `scripts/testing/pull-artifact.ts` does the GitHub calls and file writes. It uses this module to choose which artifact to download.
- `tests/unit/scripts/testing/github-artifacts.spec.ts` is the unit test for this module.

## Notes
- Expired artifacts are still listed by GitHub but can't be downloaded, so they are filtered out.
- Sorting compares `created_at` as strings with `localeCompare`. It relies on the ISO-8601 format to order correctly.
- `toSorted` returns a copy, so the input array is not mutated.
