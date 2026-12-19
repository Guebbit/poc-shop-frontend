---
source: tests/unit/scripts/repo-root-resolution.spec.ts
source_sha256: fc26a9d808eefb700bf0cabb65fc7192eedb018df9fe7bb4b70d7cff1f8efcfc
context_sha256: 75908159e6cd46790918ac6fd9aa511b63eded08338206754bbb063897f4d570
generated_at: 2026-12-19T12:30:53.089486+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/repo-root-resolution.spec.ts

## Purpose
A Vitest guard that checks every file under `scripts/` that climbs to the repo root with a hard-coded number of `..` segments really lands on the root. Moving a script one folder deeper would silently retarget the walk, and this test catches that by resolving each walk and requiring the result to contain `package.json`.

## Key elements
- `REPO_ROOT`: the repo root, resolved as three levels above this test file.
- `ROOT_WALK`: a regex matching `path.resolve(import.meta.dirname, ...)` and `path.join(import.meta.dirname, ...)`. It captures the argument list so the `..` segments can be counted.
- `RootWalk`: an interface holding `file` (repo-relative path) and `levels` (the number of `..` segments).
- `rootWalks()`: globs `scripts/**/*.ts`, normalises separators to `/`, sorts the paths, and reads each file as text. It returns one `RootWalk` for every regex match, counting quoted `".."` or `'..'` arguments.
- Sanity test `finds the walks it is meant to check`: asserts that `rootWalks()` finds at least one walk. Without it, a regex that stopped matching would make the per-file tests vacuous.
- Parameterised test (`it.each(rootWalks())`): for each walk, it resolves the script's directory plus `levels` × `..`. It then asserts that `package.json` exists there (via `globSync`) and that the resolved path equals `REPO_ROOT`.

## Relationships
The only listed neighbour is `tests/unit/scripts/mutation/ci/waves.spec.ts`. It sits in the same `tests/unit/scripts` tree, and this file doesn't import it or otherwise interact with it. This file reads the `scripts/` sources as text and doesn't import any of them.

## Notes
- Scripts are read as text and never imported. They spawn processes and read `.env` at module scope, so importing one would run it.
- The `package.json` check is separate from the path equality check. A short walk can land on `scripts/`, which resolves cleanly but has no manifest.
- Only `import.meta.dirname` walks written with `path.resolve` or `path.join` are detected. Other ways of finding the root are not checked.
- `[^)]*` ends the captured argument list at the first `)`. A nested call inside the arguments would cut the capture short.
- Test names are generated from the glob results (`$file climbs $levels level(s)...`), so the set of cases changes as scripts are added or removed.
- `globSync` is imported from `node:fs`, which needs a recent Node version.
