---
source: scripts/docs/code-citations.ts
source_sha256: a036748a996d1258c1cfe60c1c1e31889ea139a1d9457e946979d9b1fc849430
context_sha256: 250f22894e5a821dbc4a61d4487abbb093c91b3f3fab159f667800b7fe039465
generated_at: 2026-12-14T09:34:11.811824+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/code-citations.ts

## Purpose
Finds dead `docs/…` links cited *outside* `docs/` (in `src/`, `scripts/`, YAML files and `.env-example`). A citation is dead if the cited page isn't a tracked file or if its `#anchor` doesn't match a heading of that page. It resolves citations the way `check-references.ts` resolves a page's own citations. It does not judge wording, coverage or the number of citations. The file mirrors a same-named script in the paired backend repo, and neither is generated from the other.

## Key elements
- **`headingSlugs(markdown)`** returns the set of anchors a link to a page may use.
  - It slugs each heading's plain text with VitePress's `slugify` from `@mdit-vue/shared`. Link targets, backticks and `*` are stripped first.
  - Repeated headings get `-1`, `-2`, … suffixes, as markdown-it-anchor does.
  - An explicit `{#custom-id}` takes precedence over the slug.
  - Lines inside ```` ``` ```` or `~~~` fences are ignored.
- **`deadCodeCitations(root, files)`** is the main export. It takes the repo root and the list of git-tracked files, and returns one `file: citation` string per dead link, in file order.
  - Candidate pages are tracked `docs/**/*.md` files that still exist on disk.
  - Only citing files (per `isCitingFile`) that exist on disk are scanned.
  - Heading slugs are parsed once per page and cached.
  - Trailing `!.:?` punctuation is stripped from the anchor, and the anchor is URI-decoded before the lookup.
- **`CITATION`** (internal regex) matches `docs/<path>.md` with an optional `#anchor`. Its negative lookbehind `(?<![\w./:-])` skips URLs, `../` paths and a peer repo's `<dir>/docs/…`.
- **`isCitingFile`** (internal) accepts files under `src/` or `scripts/`, `*.yaml`/`*.yml` files, and `.env-example`. It excludes the following:
  - root `openapi*.yaml` and `asyncapi*.yaml`
  - `contracts/`
  - `shared/`
  - `docs/`
  - `.2brain/`

## Relationships
- `scripts/docs/check-references.ts` is the sibling checker for citations made *inside* a docs page. This file applies the same resolution rules to citations made from everywhere else.
- `tests/unit/scripts/code-citations.spec.ts` is the unit test for this module.

## Notes
- The excluded root bundles, `contracts/` and `shared/` are copies synced from the backend. Their `docs/` links name the *backend's* pages, which this repo can't resolve, so they are skipped.
- A page or citing file that is deleted from the working tree but still listed by `git ls-files` is handled explicitly. A deleted page is not a valid target, and a deleted citing file is not scanned.
- The check is purely path- and heading-based. A bare page citation with no anchor passes as long as the page is tracked and exists.
