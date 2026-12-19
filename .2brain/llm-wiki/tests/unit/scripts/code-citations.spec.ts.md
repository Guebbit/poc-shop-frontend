---
source: tests/unit/scripts/code-citations.spec.ts
source_sha256: 86d746d4b57fa93668de8dc598cdb47fc949118e139824382c1c1383acc43c27
context_sha256: 82c857802b4848e8bf7392477022b878d7f76c2f413864c64c55b9a66699a59f
generated_at: 2026-12-19T12:27:16.286514+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/code-citations.spec.ts

## Purpose
Vitest unit tests for `deadCodeCitations` from `scripts/docs/code-citations.ts`. That function finds `docs/…` links cited outside `docs/`, and `check-references.ts` calls it too. The tests run it against a throwaway scratch tree and a file list, so each case controls which doc pages and citing files exist.

## Key elements
- **`root`**: a temp directory created in `beforeEach` with `mkdtemp` and removed in `afterEach`.
- **`track(files)`**: a helper that writes a `{path: contents}` map under `root`, creating parent directories. It returns the file paths, which stand in for the `git ls-files` list.
- **Test cases** (all call `deadCodeCitations(root, files)`; the paths in them are made-up fixtures inside the scratch tree, not real repository files):
  - A cited page, and a cited anchor that matches one of its headings, give `[]`. A citation in `.env-example` counts too.
  - A listed file deleted from disk is skipped. A citation of a deleted page is reported in the form `<citing file>: <cited link>`.
  - An anchor that no heading of the page matches is reported with its `#anchor`.
  - A citation of a missing page is reported, with the trailing sentence period stripped from the link.
  - These are not flagged: a URL containing `/docs/…`, a `boilerplate-node-backend/docs/…` backend path, and a citation inside a `contracts/` YAML file (a synced contract copy).

## Relationships
- It imports only `deadCodeCitations` from `scripts/docs/code-citations.ts`, the unit under test.
- The function returns an array of strings in the form `"<citing file>: <cited link>"`. An empty array means no dead citations.

## Notes
- The tests use a real filesystem in `os.tmpdir()`, not mocks.
- The file list is passed in explicitly. Files can therefore be listed but absent on disk, and the function must tolerate that.
- Anchors are checked against the page's headings, with slug-style matching (`## Who sends which event` → `#who-sends-which-event`).
