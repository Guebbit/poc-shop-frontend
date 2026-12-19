---
source: scripts/docs/code-citations.ts
source_sha256: a036748a996d1258c1cfe60c1c1e31889ea139a1d9457e946979d9b1fc849430
<<<<<<< HEAD
context_sha256: 250f22894e5a821dbc4a61d4487abbb093c91b3f3fab159f667800b7fe039465
generated_at: 2026-12-14T09:34:11.811824+00:00
=======
context_sha256: a9727039e3b8b8d77337651e3ab45a97a83be96850d7284d0b4573a7048369c0
generated_at: 2026-12-19T06:01:12.505118+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/code-citations.ts

## Purpose
<<<<<<< HEAD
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
=======
Finds dead `docs/…` links cited outside `docs/`: in source comments, scripts, contract YAML and `.env-example`. It resolves citations the way `check-references.ts` resolves a page's own citations. It checks that the cited page is tracked and that any `#anchor` is a heading of that page. It does not judge wording, coverage or how many citations exist. It mirrors the same-named file in the paired backend, and neither is generated from the other.

## Key elements
- **`headingSlugs(markdown)`** returns the set of anchors a link to the page may use.
  - It slugs each heading's plain text with `slugify` from `@mdit-vue/shared`, which is VitePress's own method.
  - Link targets, backticks and `*` are stripped from the text first.
  - Repeated headings get `-1`, `-2`, … suffixes.
  - An explicit `{#custom-id}` overrides the generated slug.
  - `#` lines inside fenced blocks (``` or ~~~) are ignored.
- **`CITATION`** (internal regex) matches `docs/<path>.md` with an optional `#anchor`. A negative lookbehind skips URLs, `../` relative paths and a peer repo's `<dir>/docs/…`.
- **`isCitingFile(file)`** (internal) selects which tracked files may carry citations:
  - Included: `src/`, `scripts/`, any `.yml`/`.yaml` file and `.env-example`.
  - Excluded: root `openapi*.yaml` and `asyncapi*.yaml`, `contracts/`, `shared/`, `docs/` and `.2brain/`.
  - The `openapi`/`asyncapi` bundles, `contracts/` and `shared/` are synced copies from the backend, so their links name backend pages this repo can't resolve.
- **`deadCodeCitations(root, files)`** is the main export. It takes the repo root and the list of tracked files, and returns one `file: citation` string per dead link, in file order.
  - A citation is dead if the page is not a tracked, on-disk `docs/*.md` file, or if the anchor is not among its heading slugs.
  - The anchor is URI-decoded before the lookup.
  - Trailing `!.:?` is trimmed from the anchor.
  - Slugs are cached per page, so each page is parsed once.

## Relationships
- `scripts/docs/check-references.ts` is the reference checker whose resolution rules this file follows. This file handles citations outside `docs/`.
- `tests/unit/scripts/code-citations.spec.ts` is the unit test for this module.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is also a graph neighbor. Nothing in this file shows how the two are connected.

## Notes
- Files that git still lists but that are deleted from the working tree are skipped as citing files. They are also dropped from the set of valid target pages, so a citation of one counts as dead.
- Only `.md` pages under `docs/` count as targets.
>>>>>>> core
