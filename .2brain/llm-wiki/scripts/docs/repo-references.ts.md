---
source: scripts/docs/repo-references.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:34:35.395079+00:00
=======
generated_at: 2026-12-19T06:01:30.082851+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/repo-references.ts

## Purpose
<<<<<<< HEAD

Shared primitives for deciding whether a path cited in prose or in a comment still exists in this repo. It is used by `check-references.ts` (every `docs/*.md` page) and by the `local/comment-links` ESLint rule (every `.ts` comment), so both agree on what counts as a real path. Caller-specific policies, such as VitePress `./relative` resolution or paired-repo tokens, stay with each caller.

## Key elements

- `ROOT`: absolute repo root, resolved two levels above `scripts/docs/` (ESM, so it is derived from `import.meta.url`).
- `ALLOWED`: list of `{ prefix, reason }` entries for paths that legitimately do not exist in a clean checkout. These are generated outputs, reports, Cypress artefacts, build output, and `.env`. Each entry must carry a reason.
- `allowed(token)`: true if the token ends in a generated-file suffix, matches an `ALLOWED` prefix, or is a directory on the way to one (so `reports` and `reports/mutation/` are treated alike).
- `NOT_A_PATH`: regex for characters (whitespace, globs, brackets, quotes, `…`, and similar) that mark a span as prose, a glob, a type or a command rather than one path.
- `readAliases()`: reads the `paths` from `tsconfig.app.json` (comments stripped before `JSON.parse`) and returns `{ prefix, target }` pairs, for example `@/` → `src/`.
- `throughAliases(aliases, token)`: rewrites an `@alias/…` token to its real path. Non-`@` tokens pass through unchanged. It returns `undefined` for an `@scope/name` that no alias claims, since that is an npm package.
- `trackedTargets(root)`: runs `git ls-files` and returns `{ targets, roots }`. `targets` holds every tail of every tracked path plus every directory and its tails. `roots` holds the real top-level entries.
- `claimsAPath(roots, token)`: true if the last segment looks like a filename (known extension) or the first segment is a real top-level entry.
- `resolves(targets, token)`: true if the token, under any of the `SPELLINGS` (extensionless, `.ts`, `.vue`, an `index` file inside a directory, and so on), is a tail of a tracked path.

## Relationships

- `check-references.ts` and `scripts/eslint/comment-links.ts` are the two consumers of these primitives, and each layers its own policy on top.
- `scripts/git-base.ts` provides `gitEnvironment()`, which `trackedTargets` passes as the env for its `git ls-files` call.
- `tests/unit/scripts/repo-references.spec.ts` covers this module.

## Notes

- `trackedTargets` ignores `.2brain/` files. That directory mirrors every source file as `<path>.md`, and a stale mirror page would otherwise vouch for a deleted source file.
- It also drops files that `git ls-files` still lists but that no longer exist on disk (deleted and not yet staged).
- Tails are precomputed into a `Set` so the many lookups per sweep are single hash checks rather than `endsWith` scans.
- `roots` is built from the file list, not from `targets`. `targets` holds tails, so a nested path such as `products/create.vue` would otherwise make `products` look top-level.
- `claimsAPath` tests only the last segment against the filename pattern, so a suffix convention (a name that is only an extension chain, like a `.visual.cy.ts` suffix) is not mistaken for a file.
- Bare aliases such as `@api` must match whole. Wildcard aliases (`@/`) match by prefix.
- The `ALLOWED` list is meant to be argued entry by entry, not used to silence findings. A path with no reason to be absent belongs in the findings.
=======
Shared machinery for deciding whether a path cited in prose or in a comment still exists in this repo. It is used by `check-references.ts` (every `docs/*.md` page) and the `local/comment-links` lint rule (every `.ts` comment), so both agree on what counts as a real path. Policies that differ by caller stay in the callers, such as VitePress `./relative` resolution and paired-repo tokens for pages. This file holds only the primitives.

## Key elements
- `ROOT`: the repo root, computed from `import.meta.url` (ESM, so no `__dirname`).
- `ALLOWED`: a list of `{ prefix, reason }` entries for paths that legitimately don't exist in a clean checkout. Examples are `reports/*` run outputs, generated contracts, `dist/`, `node_modules/`, Cypress artefacts, `.env` and `config.js`. Each entry needs a stated reason, and the comment says it is "an argument, not a mute button".
- `allowed(token)`: returns true if the token ends in a generated-file suffix (`GENERATED_SUFFIXES`, currently just the `.generated.ts` extension) or matches an `ALLOWED` entry. A match means the token is under the prefix, equals it without the trailing slash, or is a directory on the way to it (for example `reports`).
- `NOT_A_PATH`: a regex of characters (whitespace, globs, brackets, quotes, `…` and others) that mark a span as prose, a glob, a type or a command rather than a single path.
- `readAliases()`: reads `compilerOptions.paths` from `tsconfig.app.json`, stripping `//` comment lines because the file is JSONC. It returns `{ prefix, target }` pairs, for example `@/` → `src/`.
- `throughAliases(aliases, token)`: rewrites `@alias/...` tokens to their real paths. Tokens that don't start with `@` pass through unchanged. An unclaimed `@scope/name` returns `undefined`, since it is treated as an npm package.
- `trackedTargets(root)`: runs `git ls-files` and returns `{ targets, roots }`. `targets` holds every tail of every tracked path plus every directory and its tails. `roots` holds the top-level entries.
- `claimsAPath(roots, token)`: true if the token's last segment looks like a filename (a known extension and a non-empty stem), or its first segment is a real top-level entry.
- `resolves(targets, token)`: true if the token, under any of the `SPELLINGS` suffixes, is in `targets`. The suffixes are the bare token, the extensions `.ts`, `.tsx`, `.js`, `.vue`, `.json`, `.yaml`, `.yml` and `.md`, and the `index` files under a directory with a `.ts`, `.js` or `.vue` extension.

## Relationships
- `check-references.ts` and `scripts/eslint/comment-links.ts` are the two consumers named in the module doc. They build their own policies on top of these exports.
- `scripts/git-base.ts` supplies `gitEnvironment()`, the environment passed to the `git ls-files` call in `trackedTargets`.
- `tests/unit/scripts/repo-references.spec.ts` is the unit test for these primitives. `tests/unit/scripts/mutation/ci/waves.spec.ts` is also linked in the graph, but this file shows no interaction with it.

## Notes
- `trackedTargets` excludes `.2brain/` files. That directory mirrors each source file as `<path>.md`, and a stale mirror page would otherwise make a deleted source file look like it still exists via the `.md` spelling.
- `trackedTargets` also drops files that `git ls-files` still lists but that no longer exist on disk, such as a deletion that isn't staged yet.
- `roots` is built from the file list rather than from `targets`. `targets` holds every tail, so a nested path like `products/create.vue` would otherwise make `products` look top-level.
- Tails are precomputed into a `Set` so the sweep does one hash lookup per candidate spelling. The alternative was millions of `endsWith` comparisons.
- `claimsAPath` tests only the last segment against the filename pattern. This stops suffix conventions (a name that starts with a dot, like a double-extension test suffix) from being read as filenames.
- Bare aliases such as `@types` must match whole. Wildcard aliases such as `@/` match by prefix. This keeps `@api` from claiming `@api-platform/core`.
>>>>>>> core
