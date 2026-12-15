---
source: tests/unit/scripts/git-base.spec.ts
source_sha256: badc6c1fa66e3b440b0d2b3ff6210d160b20e1f720b0b8808cc712ccd70bfe6d
context_sha256: 9ae76959eb9f61d4b6dcbce6300843d6853e86186f4a4f55c53c6079f6f250b5
generated_at: 2026-12-14T15:04:20.414656+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/git-base.spec.ts

## Purpose
Unit tests for `gitEnvironment()` from `scripts/git-base.ts`, which builds the environment that nested `git` calls in scripts run under. The tests check that git-specific variables inherited from the parent process are stripped, so a nested `git` can't be redirected or influenced by an outer git invocation.

## Key elements
- `SANDBOX` — list of variables that must never reach a nested git call:
  - repository-local: `GIT_DIR`, `GIT_WORK_TREE`, `GIT_INDEX_FILE`, `GIT_COMMON_DIR`, `GIT_PREFIX`
  - identity: `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME`, `GIT_COMMITTER_DATE`
  - injected config: `GIT_CONFIG_PARAMETERS`, `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_0`, `GIT_CONFIG_VALUE_0`
- `afterEach` — deletes every `SANDBOX` variable plus `GIT_EXEC_PATH` and `KEEP_ME` from the process environment, so tests don't leak state.
- Test 1: sets every `SANDBOX` variable, calls `gitEnvironment()`, and expects none of them in the result.
- Test 2: sets `GIT_EXEC_PATH` and `KEEP_ME`, and expects `GIT_EXEC_PATH` to be dropped and `KEEP_ME` to be kept as `'1'`.

## Relationships
- Imports `gitEnvironment` from `scripts/git-base.ts`, the only module under test.

## Notes
- `SANDBOX` is described as the "documented minimum." Test 2 shows the rule is broader: any `GIT_*` variable is dropped, and non-git variables pass through.
- The tests mutate the real `process.env` and rely on `afterEach` to clean up.
- The tests only check which variables are removed or kept. They don't check what `gitEnvironment()` adds, if anything.
