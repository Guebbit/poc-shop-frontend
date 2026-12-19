---
source: scripts/audit/design-manual/scripts/capture-task.ts
source_sha256: 4cd5e2505b90346dce9eb3b25bb2a62a65ec2431a33fbcb6df13f217ad1226a5
context_sha256: c5901497ebbfb20501ae179d0ad5e6a6564ea21fbe3d620f09194d542602ba34
generated_at: 2026-12-19T10:46:29.390611+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture-task.ts

## Purpose
The Node half of `cy.captureDesign()`. The browser can't read the screenshots Cypress wrote or write tiles. This file therefore provides two functions that run as `cy.task`s: one stitches viewport shots into model-sized tiles, and one keeps the manifest rows.

## Key elements
- `StitchSegmentRequest`: one Cypress-written PNG (absolute `path`) and the `scrollY` the browser reported when it was taken.
- `StitchRequest`: `shotId`, the `segments` (top to bottom), `bandTop` and `bandBottom` (rows of fixed chrome in every shot), and `pageHeight`.
- `estimatedTokensOf(width, height)`: returns `ceil(width × height / 750)`, Anthropic's image-token estimate.
- `stitchDesignCapture(request, root = process.cwd())`:
  - Reads each segment PNG with `pngjs`.
  - Stitches them into one page with `stitchSegments`.
  - Cuts the page into tiles of `tileHeightFor(page.width)` using `cutTiles`.
  - Writes the tiles as `tile-<n>.png` (1-based) under `CAPTURE_DIR/<shotId>/`.
  - Returns `DesignTile[]` with repo-relative `path`, `width`, `height`, `offsetY` and `estimatedTokens`.
- `RecordShotRequest`: the spec slug and a `DesignShot` row.
- `recordDesignShot(request, root = process.cwd())`: appends the shot as a JSON line to `CAPTURE_DIR/parts/<spec>.jsonl`. It first drops any existing row with the same `id`. It returns the part file path, because a task must return something serialisable.

## Relationships
- `cypress.config.ts` registers both functions as Cypress tasks.
- `tests/support/e2e/design-capture.ts` calls them from the browser side.
- `manifest.ts` supplies `CAPTURE_DIR` and the `DesignShot` and `DesignTile` types.
- `stitch.ts` supplies `stitchSegments`, `cutTiles` and `tileHeightFor`, which do the image work.
- `tests/unit/scripts/audit/capture-task.spec.ts` is the unit test for this file.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is also a graph neighbor. The file content doesn't show how the two relate.

## Notes
- Each spec writes only its own part file ("one writer per spec"), so there are no write races.
- Replacing a row with the same id handles retried tests that shoot the same screen again.
- The `root` parameter exists so tests can redirect output. Tile paths are returned relative to it, while `CAPTURE_DIR` is joined onto `root` for writing.
- The part file is rewritten in full on every call: existing lines are read back, filtered, and written again with a trailing newline.
