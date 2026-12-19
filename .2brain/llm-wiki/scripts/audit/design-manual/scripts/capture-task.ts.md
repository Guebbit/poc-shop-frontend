---
source: scripts/audit/design-manual/scripts/capture-task.ts
source_sha256: 4cd5e2505b90346dce9eb3b25bb2a62a65ec2431a33fbcb6df13f217ad1226a5
<<<<<<< HEAD
context_sha256: a5e35263ed6d206cb8608db9fa4fe3c476d7dc178efe14d5a5c37fc8bb3e8a2b
generated_at: 2026-12-14T09:27:26.820245+00:00
=======
context_sha256: c5901497ebbfb20501ae179d0ad5e6a6564ea21fbe3d620f09194d542602ba34
generated_at: 2026-12-19T05:59:16.231791+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture-task.ts

## Purpose
<<<<<<< HEAD
The Node half of `cy.captureDesign()`. The browser can't read the screenshots Cypress wrote or write new files, so this module provides the two Cypress tasks that do it: stitching viewport shots into model-sized tiles, and recording manifest rows for each shot.

## Key elements
- `StitchSegmentRequest` / `StitchRequest`: input shapes for stitching. Each segment is a PNG path plus the `scrollY` it was taken at. The request also carries `shotId`, `bandTop`/`bandBottom` (fixed chrome rows) and `pageHeight`.
- `estimatedTokensOf(width, height)`: returns `ceil(width × height / 750)`, an estimate of the image tokens a tile costs.
- `stitchDesignCapture(request, root = process.cwd())`:
  - Reads each segment PNG with `pngjs`.
  - Stitches them via `stitchSegments`.
  - Cuts the result with `cutTiles` at `tileHeightFor(page.width)`.
  - Writes `tile-<n>.png` files (1-based) under `CAPTURE_DIR/<shotId>/`.
  - Returns `DesignTile[]` (repo-relative `path`, `width`, `height`, `offsetY`, `estimatedTokens`), top to bottom.
- `RecordShotRequest`: `{ spec, shot }`, where `spec` is the spec slug and `shot` is a `DesignShot`.
- `recordDesignShot(request, root = process.cwd())`: appends the shot as a JSON line to `CAPTURE_DIR/parts/<spec>.jsonl`. It drops any existing row with the same `id` first. It returns the part file path, since a task must return something serialisable.

## Relationships
- `cypress.config.ts` registers `stitchDesignCapture` and `recordDesignShot` as Cypress tasks.
- `tests/support/e2e/design-capture.ts` is the browser-side caller. It invokes those tasks.
- `manifest.ts` supplies `CAPTURE_DIR` and the `DesignShot` / `DesignTile` types.
- `stitch.ts` supplies the pure image logic: `stitchSegments`, `cutTiles` and `tileHeightFor`.
- `tests/unit/scripts/audit/capture-task.spec.ts` is the unit test for this module.

## Notes
- Each spec has its own part file, so there is one writer per spec and no write races.
- Re-recording replaces the earlier row with the same `id`. This is for retried tests that shoot the same screen again.
- The `root` parameter defaults to `process.cwd()`. Tile paths are returned relative to `root`, while files are written under it.
- Tile files are rewritten on each stitch, and the stitch doesn't remove old tiles. I can't tell from this file whether stale ones are cleaned up elsewhere.
=======
The Node half of `cy.captureDesign()`. The browser can't read the screenshots Cypress wrote or write tiles, so this file provides the two Cypress task implementations: one stitches viewport shots into model-sized tiles, the other records a manifest row per shot.

## Key elements
- `StitchSegmentRequest`: one Cypress screenshot, with its absolute `path` and the `scrollY` the browser reported.
- `StitchRequest`: the input to the stitch task. It holds `shotId`, the top-to-bottom `segments`, `bandTop`/`bandBottom` (rows of fixed chrome per shot) and `pageHeight`.
- `estimatedTokensOf(width, height)`: returns `ceil(width × height / 750)`, the estimated image-token cost of a tile.
- `stitchDesignCapture(request, root = process.cwd())`:
  - Reads each segment PNG with `pngjs`.
  - Stitches them with `stitchSegments`.
  - Cuts the result with `cutTiles(page, tileHeightFor(page.width))`.
  - Writes numbered tile PNGs (`tile-<n>.png`, starting at 1) into `CAPTURE_DIR/<shotId>/`.
  - Returns `DesignTile[]` with repo-relative `path`, `width`, `height`, `offsetY` and `estimatedTokens`.
- `RecordShotRequest`: holds the spec slug and the `DesignShot` row.
- `recordDesignShot(request, root = process.cwd())`:
  - Appends the shot as one JSON line to `CAPTURE_DIR/parts/<spec>.jsonl`.
  - Drops any earlier row with the same `id`.
  - Returns the file path, since a task must return something serialisable.

## Relationships
- `cypress.config.ts` registers these functions as Cypress tasks.
- `tests/support/e2e/design-capture.ts` calls them from the browser side.
- `manifest.ts` supplies `CAPTURE_DIR` and the `DesignShot` and `DesignTile` types.
- `stitch.ts` supplies `stitchSegments`, `cutTiles` and `tileHeightFor`, which do the image work.
- `tests/unit/scripts/audit/capture-task.spec.ts` is the unit spec for this file.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is also linked to it in the graph. The file content doesn't show how.

## Notes
- Each spec writes only its own part file ("one writer per spec"), so there are no write races.
- Replacing by `id` makes retried tests idempotent. The part file is rewritten in full on each call, and blank lines are dropped.
- `root` is injectable, which lets tests run against a temp directory. Returned tile paths are relative to it.
>>>>>>> core
