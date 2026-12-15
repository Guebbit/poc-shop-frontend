---
source: tests/unit/scripts/document-facts.spec.ts
source_sha256: 3516ad74599e61aa70363080b6f0a255cc25e5950538edd846f438cbeba3d88b
context_sha256: a3929aa8d90eb8aa55ae4ea6843c561dadde93fc4272276dbb3fffec7b46ec21
generated_at: 2026-12-14T14:58:27.928055+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/document-facts.spec.ts

## Purpose
Vitest unit tests for `scripts/docs/document-facts.ts`, the pure half of the docs-reference check. Each rule is exercised with a small fixture page, so a rule that stops recognizing what it is meant to detect fails here instead of silently passing a real docs tree.

## Key elements
- **`npmScriptsCited` / `missingScripts`**: Tests that `npm run <script>` is read from prose, inline spans and code fences, with the argument list dropped. They also test that only scripts absent from the known set are flagged as `` `npm run X` is not a script ``.
- **`listedPackages` / `staleListings`**: Tests that only the "Packages" column of a markdown table is read, and only package-shaped backtick spans (including scoped names). A listed package that is not installed is flagged.
- **`fencedContractImports` / `unknownContractImports`**: Tests that `import { ... } from '@api…'` bindings are read only inside code fences, not from prose. The `type` marker and `as` aliases are dropped. A name that the contract's export set lacks is flagged.
- **`exportedNames`**: Tests that it collects top-level `export interface`, `type`, and `const` names (the kinds orval emits) and ignores indented exports.
- **`page(text, path?)`**: Local helper that builds a `{ path, text }` fixture, with a default path under `docs/build`.
- **`missingFrontMatter`**: Tests that a page passes with a known `type` and a non-empty, known `audience`. Cases that are reported:
  - no front-matter block
  - an unknown `type`
  - a missing, empty or unknown `audience`

  The home page (`docs/index.md`, `layout: home`) is exempt.

## Relationships
Imports eight functions from `scripts/docs/document-facts.ts` and tests them directly. It has no other dependencies. Findings are asserted as `{ page, problem }` objects.

## Notes
- The tests cover only the pure rule functions. Reading the real docs tree, `package.json` or the contract exports is outside this file.
- Front-matter assertions match the `problem` text with `expect.stringContaining` (for example `` `type` must be one of ``), so the full message wording is not pinned.
