---
source: scripts/audit/design-manual/scripts/stitch.ts
source_sha256: 33089ba4cfa75b914ec81dd89b8fdf4dce80dba9c067dd27795cc92979d1301c
context_sha256: 4fece9b077280861744bf56141aed8972f56593baba7e6f993aa172d0acd765c
generated_at: 2026-12-14T09:28:39.983393+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/stitch.ts

## Purpose
The pure half of the design capture pipeline. A long page cannot be shot in one frame, and a model shrinks images that are too large. This file therefore stitches viewport shots into one tall page image and cuts that image into overlapping tiles. It has no Cypress, browser, or disk dependencies. It works on `pngjs` `PNG` buffers only.

Pipeline: `stepsFor` (offsets) → browser shoots each → `stitchSegments` → `cutTiles`. The `stepsFor` step is named in the module header but is not defined in this file.

## Key elements
- `MAX_TILE_EDGE` (1560): maximum tile edge in px. It is kept at the lower, older-model vision limit on purpose, so every model reads a tile at full size.
- `MAX_TILE_PIXELS` (1,150,000): maximum pixels per tile, the second limit of the same rule.
- `TILE_OVERLAP` (40): rows shared by neighbouring tiles, so an element on a cut is whole in at least one tile.
- `Segment`: one viewport shot, as `png` plus the `scrollY` the browser actually reported.
- `StitchInput`: `segments`, `bandTop` and `bandBottom` (rows of fixed chrome per shot), and `pageHeight` (the canvas height).
- `Tile`: a sliced `png` plus its `offsetY` on the stitched page.
- `tileHeightFor(width)`: returns `min(MAX_TILE_EDGE, floor(MAX_TILE_PIXELS / width))`. Examples: 390 → 1560, 1024 → 1123, 1280 → 898.
- `stitchSegments(input)`: draws each shot onto a canvas of `pageHeight` at its real `scrollY`. It cuts the top band from every shot but the first and the bottom band from every shot but the last, so fixed chrome appears once. It throws `RangeError` if there are no segments.
- `cutTiles(page, maxHeight, overlap = TILE_OVERLAP)`: slices the page top to bottom into tiles of at most `maxHeight` rows. Neighbours share exactly `overlap` rows, and a short page gives one tile. It throws `RangeError` if `maxHeight <= overlap`.
- `copyRows` (internal): a `PNG.bitblt` wrapper that drops rows falling outside the canvas.

## Relationships
- `capture-task.ts`: the Cypress Node task side. Per the module header, Cypress' Node tasks call these functions with PNG buffers.
- `tests/unit/scripts/audit/design-stitch.spec.ts`: the unit test for this module. The pure design is what makes it testable without a browser.

## Notes
- Segments are placed by the reported `scrollY`, not the requested one. The last shot may overlap the one before, because the browser clamps scrolling at the page end. The later shot overwrites the overlap.
- The canvas width is taken from the first segment. The canvas height is `pageHeight`, so rows past it are dropped.
- The tile size limits were last checked on 2026-10-18 against Anthropic's vision docs. Newer models accept up to 2576 px, but the lower limit is kept deliberately.
