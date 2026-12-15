---
source: tests/unit/scripts/repo-root-resolution.spec.ts
source_sha256: fc26a9d808eefb700bf0cabb65fc7192eedb018df9fe7bb4b70d7cff1f8efcfc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:06:53.171570+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/repo-root-resolution.spec.ts

## Purpose
A Vitest guard that checks every file under `scripts/` that climbs to the repo root with a hard-coded number of `..` segments actually arrives there. Moving a script one folder deeper would silently retarget the walk. This test resolves each walk for real and requires the result to be the repo root, which holds `package.json`.

## Key elements
- `REPO_ROOT`: the repo root, resolved as three levels above this spec file.
- `ROOT_WALK`: a regex matching `path.resolve(import.meta.dirname, ...)` and its `path.join` twin. It captures the argument list so the `..` segments can be counted.
- `RootWalk`: an interface of `{ file, levels }`, one record per walk found in a script.
- `rootWalks()`: globs `scripts/**/*.ts` from `REPO_ROOT`, normalizes paths to `/`, sorts them, and reads each file as text. It returns one `RootWalk` per regex match, with `levels` counted from the quoted `".."` or `'..'` arguments.
- Test `finds the walks it is meant to check`: asserts that `rootWalks()` is non-empty. It guards against the regex silently matching nothing, which would make the other tests vacuous.
- Parameterized test (`it.each(rootWalks())`): for each walk, climbs `levels` times from the script's directory. It asserts that `package.json` exists in the result, with a message naming the file and resolved path. It then asserts the result equals `REPO_ROOT`.

## Relationships
No dependency-graph neighbors. It relies on Node built-ins (`node:fs`, `node:path`, `node:url`) and Vitest. It reads the `scripts/` sources as text and does not import them.

## Notes
- Scripts are read as text instead of imported because they spawn processes and read `.env` at module scope, so importing them would run them.
- The `package.json` check comes before the `toBe(REPO_ROOT)` check. A short walk that lands on `scripts/` still resolves as a valid path but has no manifest.
- Detection is regex-based. It only sees `path.resolve`/`path.join` calls whose first argument is `import.meta.dirname`. It counts only quoted `..` literals, and the `[^)]*` capture stops at the first `)`. Other ways of walking up are not covered.
- `globSync` from `node:fs` is used, so the test needs a Node version that provides it.
