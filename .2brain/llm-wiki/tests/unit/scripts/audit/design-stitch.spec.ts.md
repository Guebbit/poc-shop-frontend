---
source: tests/unit/scripts/audit/design-stitch.spec.ts
source_sha256: 426717107b7e6d1ddf08456344612f6c910e566525607f476a818f7da022a0fd
context_sha256: 3ae4873502726ff0d6622cf337028c782e4b0157aa2f533c13e096f39560e61f
generated_at: 2026-12-14T14:56:10.619111+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/design-stitch.spec.ts

## Purpose
Vitest unit tests for the design-manual audit's page-stitching pipeline. They check that a long page captured as several viewport screenshots is stitched into one image, then cut into overlapping tiles, with fixed top and bottom bars (bands) handled correctly.

## Key elements
- **Helpers**
  - `flat`: builds a single-colour PNG.
  - `redAt` / `blueAt`: read the red or blue channel at the start of a row.
  - `shot`: simulates a browser viewport capture. It has a red top band (blue=1), a blue bottom band (blue=2), and content whose red channel is `floor((scrollY+row)/4)`, so a row's page origin can be read back.
  - `counting`: builds a page whose red channel is `row % 251`.
- **`stepsFor`** tests:
  - The last scroll step equals the browser's max scroll (`page - viewport`).
  - The first step is 0.
  - Steps advance by viewport minus bands.
  - A page that fits gets a single step.
  - Bands that fill the viewport throw `RangeError`.
  - No page row is left uncovered.
- **`stitchSegments`** tests:
  - The canvas height equals the page height.
  - The top band appears once, at the top.
  - The bottom band appears once, at the bottom.
  - Content rows land at their page positions.
  - A one-segment page is returned unchanged.
  - An empty run throws `RangeError`.
- **`cutTiles`** tests:
  - No tile exceeds the height limit.
  - Neighbouring tiles share exactly the overlap.
  - Each tile starts at its `offsetY`.
  - The last tile ends at the page bottom.
  - A page that fits becomes one tile.
  - A limit that cannot accommodate the overlap throws `RangeError`.
- **`tileHeightFor`** tests: a 390px-wide phone gets `MAX_TILE_EDGE` (1560), 1024 gets 1123, and 1280 gets 898.
- **`classifyFixed`** tests:
  - Returns `band-top` or `band-bottom` for a wide element on the top or bottom edge.
  - Returns `other` for narrow elements (toast, FAB), wide elements away from the edges, and full-height overlays.
- **`bandsOf`** tests: takes the tallest band on each edge and ignores non-bands. It returns zeros when there is no fixed chrome.

## Relationships
- Imports `stepsFor`, `classifyFixed` and `bandsOf` from `scripts/audit/design-manual/scripts/bands.ts`.
- Imports `stitchSegments`, `cutTiles`, `tileHeightFor` and `MAX_TILE_EDGE` from `scripts/audit/design-manual/scripts/stitch.ts`.
- Nothing in this file references `plan-batches.ts`, `a11y-sweep.ts` or `action-table.ts`.

## Notes
- All images are synthetic `pngjs` PNGs, so there is no browser or file I/O.
- Pixel channels encode position, which lets tests assert where each row came from.
- The tile-height expectations (1123 at width 1024, 898 at width 1280) are hard-coded values that follow from the module's pixel budget. The budget itself is not visible here.
