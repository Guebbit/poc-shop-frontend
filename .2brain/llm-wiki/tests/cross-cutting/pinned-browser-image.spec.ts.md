---
source: tests/cross-cutting/pinned-browser-image.spec.ts
source_sha256: 63723d8d439d782a0cea23bbaf8dfab9b4d24f7b0033706553286f17c6fb73a0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:39:24.421202+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/pinned-browser-image.spec.ts

## Purpose
A Vitest guard test that keeps every GitHub Actions workflow measuring a browser on the same pinned `cypress/included` container image (tag and digest). This ensures a timing or pixel change can't come from a silent Chrome upgrade, and a bump made in one workflow but not the others fails here.

## Key elements
- `WORKFLOWS`: the workflows folder, resolved relative to the test file's directory (two levels up, then `.github/workflows`).
- `pinnedImages(workflow)`: returns every `cypress/included:…` value found on an `image:` line in a workflow's text, using a regex.
- `describe('the pinned browser image')`: reads every `.yml` file in `WORKFLOWS` and collects all pinned images into one list. It has three tests:
  - **More than one workflow:** at least 3 matching image references must exist, so the check can't pass vacuously.
  - **Tag and digest:** every image must match `:<major>.<minor>.<patch>@sha256:<64 hex chars>`.
  - **Single image:** the set of distinct image strings must have size 1.

## Relationships
No dependency-graph neighbors. It depends only on `vitest` and Node's `fs` and `path`. It reads the workflow YAML files as plain text at test time.

## Notes
- Only files ending in `.yml` are scanned. `.yaml` workflows are ignored.
- Only `image:` lines starting with `cypress/included:` are matched. Other images are ignored.
- The count is across all matches, not across files. Three matches could all come from a single workflow file, so the "more than one workflow" test name is looser than what it asserts.
- When bumping the browser image, update every occurrence in every workflow in the same change.
