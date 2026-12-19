---
source: scripts/mutation/mutate-scope.ts
source_sha256: 45ac0caff56e0e06d74a71cf2524efec207fa1c8793c0fb4358ba6aab7bcdf06
context_sha256: 943f704d25d3bf9da7209796702a937c2ce569f12a1c406c53f6d2f274b5a5f1
generated_at: 2026-12-19T10:55:35.233974+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/mutation/mutate-scope.ts

## Purpose
Defines the Stryker "mutate scope" for the repo by reading the `mutate` globs from `stryker.config.json` at call time. It lists every mutable `.ts` file, gives a line count used to size shards, and intersects a diff with that scope. The scope is read from the config instead of being mirrored by hand, so a new module can't silently go unmeasured because a copied list drifted.

## Key elements
- `isMutable(file, patterns?)`: returns true if a repo-root-relative POSIX path matches at least one include pattern and no `!`-prefixed exclude pattern. It matches with Node's `path.matchesGlob`, not Stryker's own matcher. `patterns` defaults to the config's `mutate` array, and tests can pass their own.
- `mutableFiles()`: walks `src/` recursively for `.ts` files, converts them to repo-relative POSIX paths, and keeps those that pass `isMutable`. It reads the config once for the whole walk.
- `lineCount(file)`: counts the non-blank lines in a file. It approximates Stryker's mutable-line count and is used to size shards.
- `changedMutable(changed, mutable)`: a pure set intersection of the changed files and the mutable list. It does no git or filesystem access.
- Internal: `REPO_ROOT` (two directories above this file), the `StrykerConfig` interface, and `mutatePatterns()`, which reads and parses `stryker.config.json` on every call.

## Relationships
- `scripts/mutation/run-diff.ts` uses `changedMutable` so that it can stay thin. It is covered by `tests/unit/scripts/mutation/run-diff.spec.ts`.
- `scripts/mutation/ci/cli.ts` sits next to this file in the dependency graph. It is part of the CI mutation tooling that shards work, and `tests/unit/scripts/mutation/ci/waves.spec.ts` covers that area.
- `tests/unit/scripts/mutation/mutate-scope.spec.ts` is the direct unit test for this module.
- `src/modules/shop-tasks/tests/notices.spec.ts` is linked in the graph. The file's content shows no direct interaction with it.

## Notes
- The config is read fresh on every `mutatePatterns()` call. The file's comment says this is acceptable because it runs in a short-lived CLI.
- Only `src/` is walked, so a pattern outside `src/` will never produce a file in `mutableFiles()`.
- `changedMutable` filters against the tree-derived `mutableFiles()` instead of re-applying the globs to the diff. As a result, a file the diff names but the branch later deleted drops out without a separate existence check.
- Paths must be repo-root-relative with `/` separators. `mutableFiles()` normalises them, but callers of `isMutable` must do so themselves.
