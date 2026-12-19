---
source: scripts/docs/code-citations.ts
source_sha256: a036748a996d1258c1cfe60c1c1e31889ea139a1d9457e946979d9b1fc849430
context_sha256: a9727039e3b8b8d77337651e3ab45a97a83be96850d7284d0b4573a7048369c0
generated_at: 2026-12-19T10:49:57.349227+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/code-citations.ts

## Purpose
Finds dead `docs/…` links cited *outside* `docs/`: in source comments (`src/`, `scripts/`), YAML files and `.env-example`. It resolves each citation the way `check-references.ts` resolves a page's own citations. A citation is live if the cited page is tracked and exists on disk, and any `#anchor` matches a heading of that page. It does not judge wording, coverage or citation counts. The file mirrors the same-named script in the paired backend repo, and neither is generated from the other.

## Key elements
- **`headingSlugs(markdown)`** returns the set of anchors a page can be linked by.
  - It slugs each heading's plain text with `slugify` from `@mdit-vue/shared`, which is VitePress's own slugger.
  - Link targets, backticks and `*` are stripped before slugging.
  - Repeated headings get `-1`, `-2`… suffixes, as markdown-it-anchor does.
  - An explicit `{#custom-id}` overrides the slug.
  - `#` lines inside ``` or ~~~ fenced blocks are ignored.
- **`CITATION`** (private regex) matches `docs/<path>.md` with an optional `#anchor`. A negative lookbehind excludes URLs, `../` relative paths and a peer repo's `<dir>/docs/…`.
- **`isCitingFile(file)`** (private) decides which tracked files are scanned: `src/`, `scripts/`, `*.yaml`/`*.yml` and `.env-example`. It excludes:
  - `openapi*.yaml` and `asyncapi*.yaml` at the root
  - `contracts/`, `shared/`, `docs/` and `.2brain/`
- **`deadCodeCitations(root, files)`** is the main export. It returns one `file: citation` string per dead link, in file order.
  - `files` is the list of git-tracked files, relative to `root`.
  - Heading slugs are parsed once per cited page and cached.

## Relationships
- `scripts/docs/check-references.ts` is the reference implementation for resolving a page's own citations. This file applies the same resolution to citations in non-docs files.
- `tests/unit/scripts/code-citations.spec.ts` is the unit test for `headingSlugs` and `deadCodeCitations`.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is listed as a graph neighbor. This file shows no direct interaction with it.

## Notes
- The function trusts `files` from `git ls-files`, so it separately checks `existsSync` for both pages and citing files. A file deleted from the tree but not yet committed is skipped, and a citation of a deleted page counts as dead.
- Trailing sentence punctuation (`! . : ?`) is stripped from an anchor before lookup. The anchor is then URI-decoded before comparison.
- The root OpenAPI/AsyncAPI bundles, `contracts/` and `shared/` are synced copies from the backend. Their `docs/` links point at the backend's pages, which this repo cannot resolve, so they are skipped.
