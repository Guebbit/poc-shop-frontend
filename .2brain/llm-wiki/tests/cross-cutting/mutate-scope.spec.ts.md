---
source: tests/cross-cutting/mutate-scope.spec.ts
source_sha256: 6cca98c7fcdfe6bd7474352850ddb7fa56a4cb3dbe5e346e53336889808e523a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:38:49.341709+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/mutate-scope.spec.ts

## Purpose
A vitest spec that checks the `mutate` globs in `stryker.config.json` still match real files. That config is the only place that decides which files count toward the mutation score. A glob that matches nothing, for example after a directory is renamed, would otherwise stop measuring that code without any error. This spec turns that silent gap into a failing test.

## Key elements
- `PROJECT_ROOT`: set to `process.cwd()`. The file uses this instead of a path derived from `import.meta.url`, because vitest serves the module through Vite and `import.meta.url` is not a `file:` URL there.
- `mutatePatterns()`: reads and parses `stryker.config.json` from the project root and returns its `mutate` array. Entries prefixed with `!` are exclusions.
- `mutatedFiles()`: splits the patterns into includes and excludes (with the `!` stripped). It then runs `globSync` from `node:fs` with the excludes and returns the matching files as a `Set`.
- Test `finds files to mutate`: a canary that asserts the mutated file set is non-empty. This stops the other check from passing over an empty sweep.
- Test `expands every include pattern to at least one real file`: globs each include pattern on its own and asserts that the list of patterns with zero matches is empty.

## Relationships
It has no graph neighbors and imports no project modules. It depends only on `node:fs`, `node:path` and `vitest`.

## Notes
- Tests must run from the repository root, because paths resolve against `process.cwd()`.
- The per-pattern check globs each include without applying the exclusions. A pattern whose matches are all excluded still passes that check. Only the canary test applies exclusions.
- It relies on `globSync` from `node:fs`, which needs a Node version that provides it.
