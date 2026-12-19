---
source: scripts/testing/pull-artifact.ts
<<<<<<< HEAD
source_sha256: 3e6c04769d40c7c9309a14dfd7c8edabccef2feb19f7ae696a0abea507041c5e
context_sha256: c38fc9c3c0162bc84b13c6033c1999feeb09905021e4f90e326ccc85c7671d4f
generated_at: 2026-12-14T09:48:17.536776+00:00
=======
source_sha256: e58b70c6f1268920c36231d79c7558a6a01170a2682f866ba89a2a12d26caf1a
context_sha256: 32a9bf42c4f321a389f728d2db0edee2fe14cb03951d9db0873f6dfbb53696af
generated_at: 2026-12-19T06:07:06.988768+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/testing/pull-artifact.ts

## Purpose
<<<<<<< HEAD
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
=======
Downloads the newest artifact uploaded by a scheduled GitHub Actions run and copies chosen files from it into the local checkout. It is the GitHub half of the `pull-*` scripts. Scheduled runs have no write access, so they upload their results as artifacts instead of committing them. Requires the GitHub CLI, logged in with `gh auth login`.

## Key elements
- `pullArtifact(artifact, log)` is the only function the file exports besides the `PulledFile` interface.
  - `artifact` is `{ name, files }`.
  - It lists artifacts by name and picks one with `newestArtifact`. It downloads that artifact's run and copies the files out.
  - It logs `[log] targets ← run <id> (<created_at>).`
  - It throws if no unexpired artifact from a run on `main` exists, or if GitHub can't be reached.
- `PulledFile` is the interface `{ inArtifact, target }`. `inArtifact` is the file's path inside the artifact. `target` is the destination relative to the repo root, and missing folders are created.
- `listArtifacts` (internal) runs `gh api repos/{owner}/{repo}/actions/artifacts?name=…&per_page=100`. `gh` fills in owner and repo from the checkout's remote. 100 is the page maximum.
- `download` (internal) runs `gh run download <runId> --name <name> --dir <dir>`.
- `copyInto` (internal) builds a copier that creates the target's folder and then copies one file.
- `downloadAndCopy` (internal) creates a temp directory under the OS temp dir and downloads the artifact into it. It copies all files in parallel, then removes the directory in a `finally`, so cleanup happens even on failure.

## Relationships
- `./github-artifacts` supplies the `GitHubArtifact` type and `newestArtifact`, which does the selection of the unexpired artifact from a run on `main`.
- The neighbors `scripts/lighthouse/pull-baseline.ts`, `scripts/mutation/pull-report.ts` and `scripts/mutation/ci/cli.ts` are in its dependency graph. The `pull-*` scripts are the intended callers, and the header calls this file their shared GitHub half. The file doesn't show which neighbors call it or how.

## Notes
- It calls `gh` through `execFile` with an argument list, never a shell.
- Only the first 100 artifacts with the given name are considered.
- The artifact name is interpolated into the API URL without encoding.
>>>>>>> core
