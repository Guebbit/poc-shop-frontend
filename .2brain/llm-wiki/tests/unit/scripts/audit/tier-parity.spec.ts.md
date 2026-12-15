---
source: tests/unit/scripts/audit/tier-parity.spec.ts
source_sha256: 8619e8d4a1f276c9cb59e302e4522304ada60c06cca8c603d691d29dd07e7229
context_sha256: 9cf06c560bffe230ef438680f0d3967af658cd27bb204fe6fa3bcf884b9b7ac5
generated_at: 2026-12-14T14:56:50.363431+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/tier-parity.spec.ts

## Purpose
Vitest unit tests for the tier-parity audit (`scripts/audit/tier-parity/tier-parity.ts`). They build a real throwaway git repo with two tier branches (`empty` and `core`) and check that the audit reports only differences outside `src/modules/`, after removing files under counted prefixes and files covered by the allow-list.

## Key elements
- `repo`, `git(...)`, `commit(files)`: a per-test temp repo path, a helper that runs `git` in it with a fixed identity and `gitEnvironment()`, and a helper that writes files and commits them on the current branch.
- `BASE`: a `TierParityConfig` with tiers `empty` and `core`, counted prefix `notes/`, and an empty allow-list. Cases spread it and override entries.
- `beforeEach` / `afterEach`: create a temp dir and commit a small set of fixture files on branch `empty`: one under `src/kernel/`, one under `src/modules/notes/`, and one under `notes/`. Then branch off `core`. The temp dir is removed afterwards.
- `describe('tierParity')` cases:
  - A module-only change gives no unexplained files.
  - A changed shared file, or a file only one tier has, is listed as unexplained.
  - A change under a counted prefix increments `counted` but is not listed.
  - An allow-list entry moves the file to `allowed` and keeps its `reason`.
  - An entry whose `between` pair doesn't match is not applied.
  - An entry that no difference needs is reported in `staleEntries`.
  - A missing tier branch ref makes the call throw.
- `describe('formatReport')`: the output contains the `## empty → core` heading and the backticked unexplained path.
- `describe('loadConfig')`: loads the real `scripts/audit/tier-parity/tier-parity.yaml`. It expects at least two tiers and a non-empty `reason` on every allow-list entry.

## Relationships
- Imports `tierParity`, `formatReport`, `loadConfig` and the `TierParityConfig` type from `scripts/audit/tier-parity/tier-parity.ts`. That is the unit under test.
- Imports `gitEnvironment` from `scripts/git-base.ts` and passes it as the env for the git commands that set up the test repos.

## Notes
- `tierParity` returns one report per tier pair. Tests read `[report]` for the single `empty → core` pair.
- The `loadConfig` test reads the YAML by a relative path, so it depends on the working directory being the repo root. It also checks the real config, so it can fail when that file changes.
