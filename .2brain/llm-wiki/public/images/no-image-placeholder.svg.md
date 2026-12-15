---
source: public/images/no-image-placeholder.svg
source_sha256: f3005ea4f03bec797d8f5445593520728316208600636875253da933acba27cb
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:25:36.318919+00:00
model: claude-code:claude-sonnet-5-5
---

# public/images/no-image-placeholder.svg

## Purpose
A small static SVG icon used as a generic "no image" placeholder. It draws a gray outlined picture frame containing a sun and mountain silhouette, for display wherever a real image is unavailable.

## Key elements
- **Root `<svg>`**: 64×64 `viewBox`, `fill="none"`, standard SVG namespace. It has no fixed width or height, so it scales to its container.
- **`<rect>`**: rounded frame (x=9, y=13, 46×38, `rx=4`) with a 3px `#9e9e9e` stroke and no fill.
- **`<circle>`**: filled `#9e9e9e` dot at (23, 26), r=4, representing the sun.
- **`<path>`**: a polyline `M13 44 L25.5 31.5 L34 40 L42.5 29.5 L51 44` drawn as a 3px `#9e9e9e` stroke with round caps and joins, representing mountains.

## Relationships
No graph neighbors. Nothing in the dependency graph is recorded as referencing it or being referenced by it. Consumers would reference it by path, for example as an image `src`, but that is not visible from this file.

## Notes
- The color `#9e9e9e` is hard-coded in all three shapes. It does not use `currentColor`, so CSS `color` cannot recolor it. Changing the color means editing the file.
- The background is transparent.
