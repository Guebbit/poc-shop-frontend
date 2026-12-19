---
source: scripts/git-base.ts
source_sha256: 45952eac02e06121d3c0538756f91441d3a8bfaf8ef39ce831b82771b0e29902
context_sha256: e685957642a96dd94b8aec975679a32832e74ef1d992f4dcd9aedafc89c21070
generated_at: 2026-12-19T10:53:15.369169+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/git-base.ts

## Purpose
Holds helpers shared by every script that spawns a nested `git`. Currently it provides one helper that builds a clean environment for the child process. Without it, `GIT_*` variables inherited from an outer process, such as a git hook, would redirect or alter the nested `git`.

## Key elements
- `gitEnvironment()` returns `process.env` with every variable whose name starts with `GIT_` removed, typed as `NodeJS.ProcessEnv`. It is meant to be passed as the `env` option when running a sandboxed nested `git`.

## Relationships
The graph lists these files as neighbors. Only `tests/unit/scripts/git-base.spec.ts` is clearly the unit test for this module. The file content doesn't show how the other neighbors use it, so these are inferred from their dependency-graph links:
- `scripts/audit/check-clean.ts`, `scripts/audit/tier-parity/tier-parity.ts`, `scripts/docs/check-references.ts`, `scripts/docs/repo-references.ts` and `scripts/mutation/ci/cli.ts` are the scripts linked to this module. They are presumably the ones that run a nested `git` with this environment.
- `tests/unit/scripts/audit/check-clean.spec.ts`, `tests/unit/scripts/audit/tier-parity.spec.ts` and `tests/unit/scripts/repo-references.spec.ts` are specs for those consumers.

## Notes
- The filter removes every `GIT_*` variable, not a fixed list. It covers three kinds:
  - `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE`, which override `cwd` and point `git` at the hook's own repo.
  - `GIT_AUTHOR_*` and `GIT_COMMITTER_*`, which change the identity.
  - `GIT_CONFIG_*`, which inject settings.
- The source comment says the same function also exists in the backend's `scripts/git-base.ts`. Keep the two in sync.
