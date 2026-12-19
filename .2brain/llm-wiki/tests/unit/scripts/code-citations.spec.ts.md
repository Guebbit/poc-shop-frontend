---
source: tests/unit/scripts/code-citations.spec.ts
<<<<<<< HEAD
source_sha256: 86d746d4b57fa93668de8dc598cdb47fc949118e139824382c1c1383acc43c27
context_sha256: 82c857802b4848e8bf7392477022b878d7f76c2f413864c64c55b9a66699a59f
generated_at: 2026-12-14T14:57:18.515179+00:00
=======
generated_at: 2026-12-19T06:43:38.692924+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/code-citations.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Unit tests for `deadCodeCitations` from `scripts/docs/code-citations.ts`. That function finds `docs/…` links cited from files outside `docs/` that point at a missing page or a missing heading anchor. The tests run it against a scratch directory tree so each case controls exactly which pages and citing files exist.

## Key elements
- `root`: a per-test temp directory, created in `beforeEach` with `mkdtemp` under `os.tmpdir()` and removed in `afterEach`.
- `track(files)`: a helper that writes a `{ path: content }` map under `root`, creating parent directories. It returns the keys as the file list, standing in for `git ls-files` output.
- Test cases for `deadCodeCitations(root, files)`, which returns an array of strings in the form `"<citing file>: <citation>"`:
  - **Valid citations:** a cited page, and a cited anchor that matches one of the page's headings (`#who-sends-which-event` against `## Who sends which event`), produce `[]`. The citation in `.env-example` is also accepted.
  - **Deleted files:** a listed file that no longer exists on disk is skipped. A citation of a deleted page is reported (for example, a `src/` file citing a removed `docs/` page yields `"<file>: docs/<page>.md"`).
  - **Dead anchor:** an anchor that no heading answers to is reported with the anchor included.
  - **Missing page:** a citation of a page that doesn't exist is reported. Trailing sentence punctuation is stripped, so a citation written as `docs/…/page.md#x.` is reported as `docs/…/page.md#x`.
  - **Ignored citations:** a URL (`https://example.com/docs/nope.md`), a `boilerplate-node-backend/docs/…` path, and a citation inside a file under `contracts/` (the "synced contract copy" case) all produce `[]`.

## Relationships
- Imports `deadCodeCitations` from `scripts/docs/code-citations.ts` and is its only caller here.
- It uses no mocks. It exercises the real function against real files on disk.

## Notes
- The file list is passed in explicitly, so the tests don't need git. A listed file that was removed from disk is expected to be skipped, not to throw.
- The `contracts/` exclusion is only exercised for one file under `contracts/` in a scratch tree; the test doesn't show the full rule.
>>>>>>> core
