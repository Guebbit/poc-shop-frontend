---
source: tests/unit/scripts/audit/tier-parity.spec.ts
source_sha256: 8619e8d4a1f276c9cb59e302e4522304ada60c06cca8c603d691d29dd07e7229
context_sha256: a22751cf38690a098cf5f8f41a67daf49aa38f79aaff268958445b88a1b60e3f
generated_at: 2026-12-19T12:26:37.245130+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/tier-parity.spec.ts

## Purpose
Unit tests for the tier-parity audit (`scripts/audit/tier-parity/tier-parity.ts`). Each case builds a real throwaway git repo with two tier branches (`empty` and `core`), then checks which differing files are reported as unexplained, counted, or allowed when the branches are compared outside `src/modules/`.

## Key elements
- **`git(...args)`**: runs `git` in the temp repo with a fixed test identity and the environment from `gitEnvironment()`.
- **`commit(files)`**: writes a map of repo-relative path to content, creating directories as needed, then stages and commits on the current branch.
- **`BASE`**: a `TierParityConfig` with tiers `empty` and `core`, a counted prefix `notes/`, and an empty allow-list. Cases spread it and override fields.
- **`beforeEach` / `afterEach`**: create a temp repo on branch `empty` containing three fixture files, one under `src/kernel/`, one under `src/modules/notes/` and one under `notes/`. They then check out branch `core`, and remove the repo after each case. These fixtures exist only inside the temp repo.
- **`tierParity` tests**:
  - A change only under `src/modules/` yields no unexplained files.
  - A changed shared file, or a file only one tier has, is listed as unexplained.
  - A change under a counted prefix increments `counted` without being listed.
  - An allow-list entry for the right pair moves the file into `allowed` and keeps its `reason`.
  - An entry written for another pair (`core`/`shop`) does not apply.
  - An entry that no difference needs is reported in `staleEntries`.
  - A missing tier branch makes the call throw.
- **`formatReport` test**: the output contains an `## empty → core` heading and the unexplained file as a backticked path.
- **`loadConfig` test**: loads the real `scripts/audit/tier-parity/tier-parity.yaml`. It expects at least two tiers and a non-empty `reason` on every allow-list entry.

## Relationships
- Tests `tierParity`, `formatReport`, `loadConfig` and the `TierParityConfig` type from `scripts/audit/tier-parity/tier-parity.ts`.
- Uses `gitEnvironment` from `scripts/git-base.ts` so that the git subprocesses run with a controlled environment.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a neighbor in the graph. This file doesn't import it or show any direct interaction with it.

## Notes
- The tests run real `git` against temp directories under `os.tmpdir()`, so git must be available.
- `tierParity` returns one report per tier pair. Most cases read only the first one (`const [report]`).
- The `loadConfig` test depends on the repo's actual YAML config, so it is not hermetic. It uses a path relative to the working directory.
