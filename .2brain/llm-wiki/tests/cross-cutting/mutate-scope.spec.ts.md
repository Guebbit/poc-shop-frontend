---
source: tests/cross-cutting/mutate-scope.spec.ts
generated_at: 2026-12-19T12:02:09.496530+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/mutate-scope.spec.ts

## Purpose
A vitest spec that checks the `mutate` globs in `stryker.config.json` still match real files. That file alone decides which code the mutation score covers. A glob that matches nothing, for example after a directory is renamed, would stop measuring that code without any warning. This test turns that gap into a failing test.

## Key elements
- `PROJECT_ROOT`: set to `process.cwd()`. The file uses this instead of `import.meta.url` because vitest serves the module through Vite, where `import.meta.url` is not a `file:` URL.
- `mutatePatterns()`: reads and parses `stryker.config.json` from the project root and returns its raw `mutate` array. Entries are positive globs, and a leading `!` marks an exclusion.
- `mutatedFiles()`: splits the patterns into includes and excludes (stripping the `!`). It then runs `globSync` from `node:fs` with `cwd` set to the project root and returns the matching files as a `Set`.
- Test `finds files to mutate`: asserts that the mutated set is non-empty. This is a canary so the next test can't pass over an empty sweep.
- Test `expands every include pattern to at least one real file`: globs each include pattern on its own, without the excludes. It expects the list of patterns that match zero files to equal `[]`.

## Relationships
No graph neighbors. The file does not import any project modules. It depends only on `node:fs`, `node:path` and `vitest`, and it reads `stryker.config.json` from the working directory at runtime.

## Notes
- Run it from the project root, because `process.cwd()` is the base for both the config lookup and the globbing.
- The per-pattern check ignores `!` exclusions. A pattern whose matches are all excluded still passes it.
- It relies on `globSync` from `node:fs`, which needs a Node version that provides it.
