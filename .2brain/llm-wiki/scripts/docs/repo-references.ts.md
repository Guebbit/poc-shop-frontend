---
source: scripts/docs/repo-references.ts
generated_at: 2026-12-19T10:50:15.214759+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/repo-references.ts

## Purpose
Shared machinery for deciding whether a path cited in prose or a comment still exists in this repo. It is used by `check-references.ts` (every `docs/*.md` page) and the `local/comment-links` ESLint rule (every `.ts` comment), so both agree on what counts as a real path. Caller-specific policies, such as VitePress `./relative` links and paired-repo tokens for pages, stay in each caller.

## Key elements
- `ROOT`: the repo root, resolved as two levels above this file via `import.meta.url`, since the package is ESM and has no `__dirname`.
- `ALLOWED`: a list of `{ prefix, reason }` entries for paths that are legitimately absent from a clean checkout. These are generated outputs, run reports, Cypress artefacts, build output, `.env`, and bare names such as `driver.js`. Each entry carries a reason.
- `allowed(token)`: true when the token ends in one of the private `GENERATED_SUFFIXES` (currently the `.generated.ts` suffix, which is not a file name). It is also true when the token matches an `ALLOWED` prefix, equals one without its trailing slash, or is a directory on the way to one.
- `NOT_A_PATH`: a regex of characters (whitespace, glob and type punctuation, backticks, `…`) that mark a span as prose, a glob or a command rather than one path.
- `readAliases()`: reads the path aliases from `tsconfig.app.json`. It strips whole-line `//` comments, parses the JSON, and returns `{ prefix, target }` pairs, for example `@/` → `src/`.
- `throughAliases(aliases, token)`: rewrites an `@alias/…` token to its real path. It returns the token unchanged if it doesn't start with `@`, and `undefined` if no alias claims it, which means an npm package.
- `trackedTargets(root)`: runs `git ls-files` and returns `{ targets, roots }`. `targets` holds every tail of every tracked path plus every directory and its tails. `roots` holds the real top-level entries.
- `claimsAPath(roots, token)`: true if the last segment looks like a filename (known extension) or the first segment is a real top-level entry.
- `resolves(targets, token)`: true if the token plus any of the private `SPELLINGS` suffixes is in `targets`. The suffixes are the empty string, the extensions `.ts`, `.tsx`, `.js`, `.vue`, `.json`, `.yaml`, `.yml` and `.md`, and the directory-index forms (`index` with a `.ts`, `.js` or `.vue` extension) appended after a `/`.

## Relationships
- `check-references.ts` and `comment-links.ts` are the two consumers named in the module doc. They build their own policies on these primitives.
- `../git-base` supplies `gitEnvironment()`, the env passed to the `git ls-files` call in `trackedTargets`.
- `tests/unit/scripts/repo-references.spec.ts` is the unit spec for this module. `tests/unit/scripts/mutation/ci/waves.spec.ts` is also linked in the graph, but this file shows no direct interaction with it.

## Notes
- `trackedTargets` excludes `.2brain/`. That directory mirrors each source file as `<path>.md`, and without the exclusion the `.md` spelling would let a stale mirror page vouch for a deleted source file.
- It also skips files that `git ls-files` still lists but that no longer exist on disk, such as deleted but unstaged files.
- `roots` is built from the file list, not from `targets`, because `targets` contains every tail. Otherwise a nested path such as `products/create.vue` would make `products` look top-level.
- The tail and set design replaces a per-token `endsWith` scan. The sweep asks over a thousand questions across about a dozen spellings each.
- Bare aliases such as `@api` must match whole, while wildcard aliases such as `@/` match by prefix. This stops `@api` from claiming `@api-platform/core`.
- `claimsAPath` tests only the last path segment against its filename pattern, so a suffix convention (a dotted suffix such as a visual-test marker) is not mistaken for a file.
- `ALLOWED` entries should have a reason to be absent. A path with no such reason belongs in the findings.
