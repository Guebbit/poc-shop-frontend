---
source: scripts/testing/pull-artifact.ts
source_sha256: 3e6c04769d40c7c9309a14dfd7c8edabccef2feb19f7ae696a0abea507041c5e
context_sha256: c38fc9c3c0162bc84b13c6033c1999feeb09905021e4f90e326ccc85c7671d4f
generated_at: 2026-12-14T09:48:17.536776+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/pull-artifact.ts

## Purpose
Downloads the newest artifact a nightly workflow uploaded and copies selected files out of it into the working tree. It is the GitHub half of the `pull-*` scripts. Nightlies have no write access, so they upload their measurements as artifacts instead of committing them. Requires the GitHub CLI, logged in with `gh auth login`.

## Key elements
- `PulledFile` (exported interface): one file to copy. `inArtifact` is its path inside the artifact. `target` is its destination relative to the repo root, and missing folders are created.
- `pullArtifact(artifact, log)` (exported): the entry point.
  - `artifact` is `{ name, files }`. `log` is the tag used in the console message.
  - It lists artifacts by name and picks one with `newestArtifact`. It then downloads and copies that artifact's files, and logs the targets, run id and creation time.
  - It throws if no unexpired artifact from a run on `main` exists. GitHub being unreachable also makes it fail.
- `listArtifacts` (internal): runs `gh api repos/{owner}/{repo}/actions/artifacts?name=…&per_page=100`. `gh` fills in owner and repo from the checkout's remote. 100 is the endpoint's page maximum.
- `download` (internal): runs `gh run download <runId> --name <name> --dir <dir>`.
- `copyInto` (internal): returns a copier that creates the target folder and then copies the file from the download directory.
- `downloadAndCopy` (internal): creates a temp directory under `os.tmpdir()`, downloads into it, and copies all files in parallel. It always removes the temp directory afterwards, even if a step failed.

## Relationships
- `./github-artifacts`: supplies `newestArtifact` and the `GitHubArtifact` type. `pullArtifact` uses them to choose which listed artifact to download, and the "newest unexpired artifact from a run on `main`" rule lives there.
- `scripts/mutation/pull-report.ts` and `scripts/lighthouse/pull-baseline.ts`: neighbor `pull-*` scripts. This module is the shared GitHub fetch step for scripts of this kind. The code shown does not import them or reference them by name.

## Notes
- `gh` is invoked via `execFile` with an argument list, never through a shell.
- Only the first page of up to 100 artifacts is considered. There is no pagination.
- The `name` is interpolated into the API query string without encoding.
