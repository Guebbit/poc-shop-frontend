---
source: scripts/docs/check-references.ts
source_sha256: 491c318a998c418b0545c96e852887b7bbf7fb41b9d4ed5d580c691fcb255c2a
context_sha256: 7933395448ab064a14a6b0a602beb2d247779de25a6cfabd3b32c17d5a15c1bf
generated_at: 2026-12-14T09:33:58.579085+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/check-references.ts

## Purpose

A `tsx` CLI, run as one step of `npm run check`, that verifies every file path the docs *claim* exists actually does. `docs:build` already fails on dead links between pages, but nothing catches a dead *fact* (e.g. a page citing a path that has since been removed). This script sweeps the docs' inline code spans, resolves each claimed path against the repo tree (and the paired backend's tree), and reports unresolved ones. It mirrors the same-named script in the paired backend, but the two are independent and not generated from each other.

## Key elements

- **`ROOT`**: repo root, derived from `import.meta.url` (ESM, so no `__dirname`).
- **`PEER_DIRECTORY`**: basename of `DEFAULT_BACKEND_PATH`; docs cite the paired repo by this directory name.
- **`MIN_PAGES` (65) / `MIN_REFERENCES` (200)**: floors so a sweep that silently reads nothing fails instead of reporting a clean tree. Raise them as docs grow; never lower them to make a run pass.
- **`IGNORE_LINE`** (`<!-- doc-paths:ignore -->`): skips a whole line that deliberately names an absent path.
- **`Finding`, `Scan`, `Claim`**: shapes for an unresolved claim (page and token), a page's scan result (tokens and findings), and a claimed path with an optional `#anchor`.
- **`brokenLinkAnchors(page, markdown, anchorsOf)`**: finds Markdown links to a `.md` page with an anchor, or to an anchor on the same page (`#anchor`), where no heading of the target page matches the anchor. It skips fenced blocks, ignore-marked lines, other sites and non-`.md` targets.
- **`anchorPageFor(pages)`**: maps every path suffix of each page to its full path, so a claim's spelling can be looked up straight to the page whose headings settle it.
- **`toPath(span)`**: normalizes a code span into a path plus optional anchor. It rejects `NOT_A_PATH` matches, URLs, `./` and `../` paths, and `/` routes. It strips `:line` / `:name` locators, trailing punctuation and trailing slashes, and keeps the `#anchor`.
- **`tokenOf(span, aliases, roots)`**: `toPath`, then alias rewriting, the "does this look like a path" test and the allow-list. It returns a `Claim` or nothing.
- **`isReal(claim, own, peer, anchorsOf)`**: resolves a claim. A path starting with `PEER_DIRECTORY/` is resolved against the peer's files and skipped if there is no peer checkout. Otherwise it resolves by suffix in this repo, then checks any anchor against the page's headings. Anchors are only checked for pages in this repo.
- **`scanPage(markdown, context)`**: goes line by line, skips ignore-marked lines, and collects the claimed tokens and the unresolved findings from inline code spans.
- **`DEPENDENCIES_PAGE`**: `docs/reference/package-dependencies.md`, whose dependency listings must name only installed packages.
- **`BACKEND_SCRIPTS`**: `host`, `sync:frontend` and `demo`. These are scripts the docs tell readers to run in the backend, so they are exempt from the "must be in this repo's `package.json`" check. They are named explicitly, not read from the peer.
- **`readPackage()`**: reads this repo's `package.json` and returns its script, dependency and devDependency names.

The shown portion of the file ends partway through `readPackage`, so the main orchestration, the exit code and the use of the `Finding` type are not documented here.

## Relationships

- **`./repo-references`**: supplies the path-claim primitives: `ALLOWED`/`allowed`, `claimsAPath`, `NOT_A_PATH`, `readAliases`, `resolves`, `throughAliases` and `trackedTargets`. These handle alias rewriting, suffix resolution and the path/not-path decision.
- **`./code-citations`**: `deadCodeCitations` checks `docs/…md#anchor` citations in `src/`, `scripts/`, YAML and `.env-example`. `headingSlugs` provides the heading anchors used for anchor checks.
- **`./document-facts`**: supplies the other fact checks (`exportedNames`, `missingFrontMatter`, `missingScripts`, `staleListings`, `unknownContractImports`) and the `DocumentPage` and `FactFinding` types.
- **`../pairing/paired-backend-path`**: `DEFAULT_BACKEND_PATH` and `resolveBackendPath` locate the paired backend checkout for cross-repo resolution.
- **`../git-base`**: `gitEnvironment` provides the environment for git subprocesses. Together with the imported `execFileSync`, this suggests the tracked file list comes from git, though that part is not visible in the shown code.

## Notes

- Only inline code spans are swept. Fenced blocks are treated as code samples, not claims about the tree.
- A slash alone does not make a path. `text/html`, `grafana/loki` and `vue/no-unused-vars` are not paths. A token qualifies only if it ends in a real filename or starts at something at the repo root.
- `@`-prefixed tokens are rewritten through `tsconfig.app.json` path aliases. A token matching no alias, such as `@vueuse/core`, is treated as an npm package.
- Citing the paired repo by its package name instead of its directory name is deliberately a finding.
- Anchors on `.md` paths in this repo are checked against that page's own headings. The peer's headings are not parsed.
