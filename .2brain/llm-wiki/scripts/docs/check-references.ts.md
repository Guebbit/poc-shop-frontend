---
source: scripts/docs/check-references.ts
source_sha256: ff15ab95d52d26ad2b9a2c7e3da235c41d7aed1a25891f3899bc5f691feb6a4c
context_sha256: 7933395448ab064a14a6b0a602beb2d247779de25a6cfabd3b32c17d5a15c1bf
generated_at: 2026-12-19T10:49:50.140940+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/check-references.ts

## Purpose
A CLI step of `npm run check:docs-links` that checks every file path the docs claim exists against the files that actually exist. `docs:build` already rejects dead links between pages, but nothing else catches a dead *fact*, such as a page citing a path that was removed. This script is the only check for that kind of rot. It is the frontend repo's counterpart of the paired backend's own `scripts/docs/check-references.ts`. The two share an idea but are not generated from each other.

## Key elements
- **`ROOT`**: the repo root, resolved from `import.meta.url` because the package is ESM.
- **`PEER_DIRECTORY`**: the basename of `DEFAULT_BACKEND_PATH`. Docs cite the paired repo by this directory name.
- **`MIN_PAGES` (65) / `MIN_REFERENCES` (200)**: floors. A sweep that reads too little fails instead of reporting a clean tree. The file says to raise them as the docs grow and never to lower them to make a run pass.
- **`IGNORE_LINE`** (`<!-- doc-paths:ignore -->`): a line carrying it is skipped whole, for prose that deliberately names an absent path.
- **`Finding`, `Scan`, `Claim`**: types for an unresolved claim (page and token), a page's tokens and findings, and a path with an optional `#anchor`.
- **`brokenLinkAnchors(page, markdown, anchorsOf)`**: finds markdown links to a page with an anchor, or to an anchor on the same page, where the anchor matches no heading of the target page. It skips fenced blocks, ignore-marked lines, URL schemes and non-`.md` targets.
- **`anchorPageFor(pages)`**: maps every path suffix of each page to its full path, so an anchor lookup can start from a claim's spelling.
- **`toPath(span)`**: normalizes an inline code span into a path plus an optional anchor. It returns nothing for:
  - non-path text (matched by `NOT_A_PATH`), URLs and `mailto:`;
  - `./` or `../` paths;
  - routes starting with `/`;
  - tokens starting with `-` or `$`.

  It strips a `:line` or `:name` locator, trailing punctuation and trailing slashes.
- **`tokenOf(span, aliases, roots)`**: turns a span into a `Claim`. It applies `throughAliases`, then drops anything that fails `claimsAPath` or is `allowed`.
- **`isReal(claim, own, peer, anchorsOf)`**: decides whether a claim resolves.
  - A path starting with the peer directory is resolved against the peer's files. If no peer checkout exists, that check is skipped rather than failed.
  - Otherwise the path is resolved by suffix against this repo's files.
  - If the claim has an anchor and the target is a page this repo tracks, the anchor must match one of that page's headings.
- **`scanPage(markdown, context)`**: goes through a page line by line, skips ignore-marked lines, and checks each backtick span with `tokenOf` and `isReal`. It returns the tokens and the findings.
- **`DEPENDENCIES_PAGE`**: `docs/reference/package-dependencies.md`, whose dependency listings must name only installed packages.
- **`BACKEND_SCRIPTS`** (`host`, `sync:frontend`, `demo`): scripts the docs may cite that live in the backend's `package.json`, not this repo's. They are listed by name rather than read from the peer.
- **`readPackage()`**: reads this repo's `package.json` and returns the script, dependency and devDependency names.

## Relationships
- `./repo-references`: supplies the path-claim logic: `ALLOWED`, `allowed`, `claimsAPath`, `NOT_A_PATH`, `readAliases`, `resolves`, `throughAliases` and `trackedTargets`. `readAliases` and `throughAliases` handle the `@`-prefixed path aliases.
- `./code-citations`: supplies `deadCodeCitations` and `headingSlugs`. These check `docs/…md#anchor` citations in `src/`, `scripts/`, YAML and `.env-example`, and provide the heading slugs used for anchor checks.
- `./document-facts`: supplies the page-level fact checks `exportedNames`, `missingFrontMatter`, `missingScripts`, `staleListings` and `unknownContractImports`, plus the `DocumentPage` and `FactFinding` types.
- `../pairing/paired-backend-path`: supplies `DEFAULT_BACKEND_PATH` and `resolveBackendPath`, which locate the paired backend checkout for cross-repo resolution.
- `../git-base`: supplies `gitEnvironment`. Together with the imported `execFileSync`, it suggests the script runs git (probably to list tracked files), but the visible part of the file doesn't show that.

## Notes
- Only inline code spans are swept. Fenced blocks are treated as samples and ignored.
- A slash alone doesn't make a path. A token must end in a real filename or start at something that sits at the repo root. This keeps `text/html`, `grafana/loki` and `vue/no-unused-vars` from being flagged.
- `@`-prefixed tokens are rewritten through the repo's path aliases, so `@/x` is checked and `@vueuse/core` is left alone as an npm package.
- Anchors are checked only for pages in this repo. The peer's headings are its own repo's responsibility.
- Citing the backend by its package name instead of its directory name counts as a finding.
- The shown part of the file ends in the middle of `readPackage`. The main sweep and the exit logic are not visible here.
