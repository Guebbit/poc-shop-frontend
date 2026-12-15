---
source: tests/support/e2e/design-capture.ts
source_sha256: 1c1ed048aaee4fd8ba50bfe6344b48a0abcd8942d14ad40bee4bfff3f9a990db
context_sha256: 35a834a27c08ad3eee143c20db90fca340c6b5a5ae276d9b6925749ac8eb37f7
generated_at: 2026-12-14T14:25:54.725814+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/design-capture.ts

## Purpose
Defines the Cypress custom command `cy.captureDesign()`, which photographs the current page in viewport-sized pieces so an AI reviewer (which can read PNGs and `.vue` files but cannot open a browser) can review the design. It only gathers evidence and never asserts on the design. The one exception is a piece of the wrong size, which fails the test. The Node-side tasks in `capture-task.ts` stitch and tile the pieces.

## Key elements
- **`CaptureRequest`** (exported interface): identity of a shot, with `id` (capture-matrix id), `caseName`, `viewport` (`ViewportName`), `theme` (`'light' | 'dark'`), `locale`, `role` (`anonymous` or an e2e persona) and `state` (`DesignShot['state']`).
- **`Cypress.Chainable.captureDesign(request)`**: a global type augmentation declaring the command. It photographs the page in viewport pieces, stitches them into tiles and records the shot in the capture manifest.
- **`Scroller` / `Measured`** (internal interfaces): `Scroller` is what scrolls the page. `Measured` holds the pre-shot facts: the scroller (null if the page can't scroll), visible fixed elements with handles, whether sticky elements repeat, input facts and headings.
- **`findScroller(win)`**: picks the scrolling element. If a `.v-overlay--active` or active temporary navigation drawer is present, it uses that overlay's viewport-filling scroller, or returns null (one piece) if there is none. Otherwise it uses the document if it is taller than the viewport.
- **`measure(win)`**: reads the page into a `Measured`. It stamps `data-design-capture-fixed="<n>"` on each on-screen visible fixed element. Sticky elements only set `stickyRepeats` when they are not inside their own scroll area. Fixed elements that are off screen (the skip link, a closed drawer) are ignored.
- **`inputsOf` / `labelOf` / `headingsOf`**: collect what a picture can't show. `inputsOf` gathers label, type, `inputmode`, `autocomplete` and `enterkeyhint` of form controls. `headingsOf` gathers the visible `h1`–`h3` outline.
- **`describeElement`, `isVisible`, `ownScroller`**: small DOM helpers for naming an element, checking visibility and finding the nearest self-scrolling ancestor.
- **`waitForVisibleImages()`**: retries via `cy.get('body').should(...)` until all on-screen `img` elements are complete.
- **`hideNonBands(bandHandles, handles)`**: injects a `<style data-testid="design-capture-hide">` that sets `visibility: hidden` on measured fixed elements that are not bands (such as toasts), so they appear only in the first piece.

## Relationships
- Imports `shotSizeProblem` from `scripts/e2e/shot-size.ts` to check each piece is the viewport's size.
- Imports `VIEWPORTS` and `ViewportName` from `scripts/e2e/viewports.ts` for the viewport sizes.
- Imports types `DesignShot`, `InputFact` and `PageGeometry` from `manifest.ts`, which defines the recorded shot shape.
- Imports types `RecordShotRequest` and `StitchRequest` from `capture-task.ts`, the Node tasks that stitch and tile the pieces and record the shot.
- Imports `bandsOf`, `stepsFor` and the `FixedBox` type from `bands.ts`. This is how fixed elements are classified as bands and scroll steps are computed.
- Imports `moduleOfSpec` from `capture-matrix.ts`.
- Lives alongside `tests/support/e2e/e2e.ts` in the e2e support folder.
- `docs/reference/scripts.md`, `languages-list-actions.spec.ts` and `TaskDetail.vue` are graph neighbors, but this part of the file shows no direct interaction with them.

## Notes
- The overlay rule matters: a fullscreen dialog scrolls inside itself, while a menu or open drawer without a viewport-filling scroller blocks the document and yields a single piece.
- The page is "frozen" and fixed elements are stamped before shooting, and non-band fixed elements are hidden after the first piece. This keeps toasts and similar elements from repeating down the stitched image.
- The wrong-size check exists because a clamped shot would be reviewed as a crop.
- This portion of the file ends before the per-piece shooting function and the command registration, so those are not described here.
