---
source: scripts/git-base.ts
source_sha256: 45952eac02e06121d3c0538756f91441d3a8bfaf8ef39ce831b82771b0e29902
context_sha256: d94c1a70c49a483f76ad6a43984810edc2241402660ec7aeed9e92d93db97a05
generated_at: 2026-12-14T09:42:43.217652+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/git-base.ts

## Purpose
Shared helper for scripts that spawn a nested `git`. It provides a sanitized copy of the environment so the child `git` isn't affected by `GIT_*` variables inherited from an outer process, typically a git hook.

## Key elements
- `gitEnvironment()`: returns `process.env` with every variable whose name starts with `GIT_` removed. The result is a new `NodeJS.ProcessEnv` object, and `process.env` itself is not modified.

## Relationships
- Neighbor scripts that run nested `git` commands (`scripts/audit/check-clean.ts`, `scripts/audit/tier-parity/tier-parity.ts`, `scripts/docs/check-references.ts`, `scripts/docs/repo-references.ts`) are the intended consumers of this helper.
- Tests: `tests/unit/scripts/git-base.spec.ts` covers the helper directly. The other specs (`check-clean.spec.ts`, `tier-parity.spec.ts`, `repo-references.spec.ts`) cover the scripts that depend on it.

## Notes
- Variables stripped include those a hook sets, such as `GIT_DIR`, `GIT_WORK_TREE` and `GIT_INDEX_FILE`. These would override `cwd` and point the nested `git` at the hook's own repo. They also include `GIT_AUTHOR_*` and `GIT_COMMITTER_*`, which change the identity, and `GIT_CONFIG_*`, which injects settings.
- The filter is a blanket `GIT_` prefix match, not an allowlist, so any `GIT_*` variable is dropped, including harmless ones.
- The source comment says the same function lives in the BE's `scripts/git-base.ts`. Keep the two in sync.
