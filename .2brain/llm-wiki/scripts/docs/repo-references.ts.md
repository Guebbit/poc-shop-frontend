---
source: scripts/docs/repo-references.ts
generated_at: 2026-12-14T09:34:35.395079+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/repo-references.ts

## Purpose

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
