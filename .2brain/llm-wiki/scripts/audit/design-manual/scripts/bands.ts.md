---
source: scripts/audit/design-manual/scripts/bands.ts
source_sha256: c3b83cedfe7547a4ed1dd39d1dc9a58e0f3fbfedce9ca5657174624a0a51d3dc
context_sha256: 3656bc1857ae426d022c9d9874de526cb0a7e0a3be6c3b91a4b76f2b66ca559f
generated_at: 2026-12-14T09:26:56.798074+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/bands.ts

## Purpose
Browser-safe arithmetic shared by the design capture's two halves: where to scroll when shooting a tall page, and which fixed-position elements count as repeating "bands" to cut out. It exists as a separate module because `design-capture.ts` runs in the browser bundle, while the stitching half needs `pngjs`, which can't load there. The file is pure: no Cypress, DOM, disk, or image library.

## Key elements
- `stepsFor(pageHeight, viewportHeight, bandTop, bandBottom)` returns the scroll offsets to shoot.
  - It returns `[0]` if the page fits in the viewport.
  - Otherwise it steps by `viewportHeight - bandTop - bandBottom` and always ends on the browser's maximum scroll (`pageHeight - viewportHeight`), so the last two shots overlap.
  - It throws `RangeError` if the bands leave no room to advance.
- `FixedBox` is the interface for a visible `position: fixed` element measured against the viewport: `selector`, `top`, `height`, `width`.
- `FixedClass` is the type `'band-top' | 'band-bottom' | 'other'`.
  - Bands repeat in every shot and are cut out.
  - `other` (for example a toast or a floating button) is kept in the first shot and hidden in the rest.
- `classifyFixed(box, viewport)` sorts a box into a `FixedClass`.
  - A band must be at least half the viewport width and touch the top or bottom edge.
  - A box touching both edges is `other`.
- `bandsOf(boxes, viewport)` returns `{ bandTop, bandBottom }`: the tallest top band and the tallest bottom band, so one cut covers every band.

## Relationships
- `tests/support/e2e/design-capture.ts` runs in the browser bundle and is the browser-side consumer. The header comment names it as one of the two halves that share these numbers.
- `tests/unit/scripts/audit/design-stitch.spec.ts` is a unit-test neighbor. The file is pure, which makes it straightforward to test.

## Notes
- The last scroll offset deliberately overlaps the previous one. The stitcher overwrites the overlap with identical rows.
- The top edge wins in `classifyFixed`, so a full-height overlay is classed `other` and stays out of the band arithmetic.
- Band height is measured differently at each edge: the top band is `top + height`, and the bottom band is `viewport.height - top`.
