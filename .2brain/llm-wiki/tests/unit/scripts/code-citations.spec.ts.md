---
source: tests/unit/scripts/code-citations.spec.ts
source_sha256: 86d746d4b57fa93668de8dc598cdb47fc949118e139824382c1c1383acc43c27
context_sha256: 82c857802b4848e8bf7392477022b878d7f76c2f413864c64c55b9a66699a59f
generated_at: 2026-12-14T14:57:18.515179+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/code-citations.spec.ts

## Purpose
Vitest unit tests for `deadCodeCitations` from `scripts/docs/code-citations.ts`. That function finds `docs/…` links cited outside `docs/` that no longer resolve. The tests run it against a throwaway directory tree, so each case controls exactly which doc pages and citing files exist.

## Key elements
- `deadCodeCitations(root, files)` (imported, under test): takes a root directory and a file list (what `git ls-files` would return), and returns strings of the form `"<citing file>: <citation>"` for dead citations.
- `track(files)`: test helper that writes a `{ path: contents }` map under the scratch root, creating parent directories, and returns the path list to pass as `files`.
- `beforeEach` / `afterEach`: create a fresh `mkdtemp` directory in the OS tmpdir (`code-citations-` prefix) and remove it after each test.
- Test cases:
  - A cited page and a cited anchor matching one of its headings (`#who-sends-which-event` for `## Who sends which event`) are accepted. A citation in `.env-example` also counts.
  - A listed file deleted from disk is skipped without error. A citation of a deleted page is reported as `<citing file>: <page path>`.
  - An anchor that matches no heading is reported with the anchor included.
  - A citation of a nonexistent page is reported. Trailing sentence punctuation is stripped, so a citation ending in `#x.` is reported as ending in `#x`.
  - Three kinds of reference are ignored: an `https://…/docs/…` URL, a `boilerplate-node-backend/docs/…` backend page, and a citation inside a synced contract copy (an OpenAPI YAML file under a `contracts/` directory in the scratch tree).

## Relationships
- Imports only `scripts/docs/code-citations.ts` and exercises its `deadCodeCitations` export directly. It uses the real filesystem rather than mocks.

## Notes
- The tests don't use git. The `files` argument stands in for `git ls-files`, so a file can be "tracked" but missing on disk. The second test relies on this.
- Anchors are checked against the page's markdown headings, using slug form (lowercase, hyphenated).
