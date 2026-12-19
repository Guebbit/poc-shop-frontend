---
source: scripts/testing/pull-artifact.ts
source_sha256: e58b70c6f1268920c36231d79c7558a6a01170a2682f866ba89a2a12d26caf1a
context_sha256: 32a9bf42c4f321a389f728d2db0edee2fe14cb03951d9db0873f6dfbb53696af
generated_at: 2026-12-19T10:57:15.039280+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/pull-artifact.ts

## Purpose
Downloads the newest artifact that a scheduled GitHub Actions run uploaded and copies chosen files from it into the local checkout. Scheduled runs have no write access, so they upload their results as artifacts instead of committing them. This is the GitHub half of the `pull-*` scripts. It requires the GitHub CLI, logged in with `gh auth login`.

## Key elements
- `PulledFile` (exported interface): one file to copy. `inArtifact` is its path inside the artifact. `target` is where to write it, relative to the repo root.
- `pullArtifact(artifact, log)` (exported): the entry point. `artifact` is `{ name, files }`. It does the following:
  - Lists artifacts by name.
  - Picks one with `newestArtifact`.
  - Downloads and copies the files.
  - Logs `[log] <targets> ← run <id> (<created_at>).`
  - Throws if no unexpired artifact from a run on `main` exists, or if GitHub can't be reached.
- `listArtifacts(name)` (internal): calls `gh api repos/{owner}/{repo}/actions/artifacts?name=…&per_page=100`. `gh` fills in `{owner}/{repo}` from the checkout's remote. 100 is the endpoint's page maximum.
- `download(runId, name, directory)` (internal): runs `gh run download <id> --name <name> --dir <dir>`.
- `copyInto(directory)` (internal): returns a copier that creates the target's folder and copies one file.
- `downloadAndCopy(runId, artifact)` (internal):
  - Downloads into a temp directory under the OS temp dir, named `<name>-…`.
  - Copies the files in parallel.
  - Removes the temp directory afterwards, whether the copy succeeded or failed.

## Relationships
- `scripts/testing/github-artifacts.ts`: provides `newestArtifact` (selection logic) and the `GitHubArtifact` type. This file only lists, downloads and copies.
- `scripts/mutation/pull-report.ts` and `scripts/lighthouse/pull-baseline.ts`: the `pull-*` scripts this file serves. They are the likely callers of `pullArtifact`, and the log tag example `mutation-pull` fits that. Their exact call sites are not visible here.
- `scripts/mutation/ci/cli.ts`: listed as a graph neighbor. No direct interaction is visible in this file.

## Notes
- `execFile` passes arguments as a list and never goes through a shell, so the artifact name is not shell-interpolated.
- The artifact name is placed in the API query string unescaped.
- The chosen artifact's `workflow_run.id` is used for the download. Which artifact counts as newest, and which runs count as being on `main`, is decided in `newestArtifact`.
- The module's doc comment points to a section named "the-sweep-holds-no-write-access" in a mutation-testing doc for the design rationale.
