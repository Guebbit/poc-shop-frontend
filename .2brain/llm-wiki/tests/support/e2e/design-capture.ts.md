---
source: tests/support/e2e/design-capture.ts
source_sha256: 1c1ed048aaee4fd8ba50bfe6344b48a0abcd8942d14ad40bee4bfff3f9a990db
context_sha256: 7f49601a4893ca9a88cf4b49d1df8cc59222772ec06d95f69c5720a96f8fcfea
generated_at: 2026-12-19T12:09:47.022231+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/design-capture.ts

## Purpose
Defines the Cypress custom command `cy.captureDesign()`. It photographs the current page as a series of viewport-sized PNG pieces so a reviewer, including an AI that can read images and `.vue` files but can't open a browser, can inspect the design. It captures evidence only and never asserts on the design. The pieces are handed to Node tasks in `capture-task.ts` to be stitched, tiled and recorded in the capture manifest. The file's header names `docs/understand/design-judgement.md` as the reading guide.

## Key elements
- **`CaptureRequest`** (exported interface): the identity of a shot. Fields are `id` (from the capture matrix), `caseName`, `viewport` (`ViewportName`), `theme` (`'light' | 'dark'`), `locale`, `role` (`anonymous` or an e2e persona) and `state` (`DesignShot['state']`).
- **`Cypress.Chainable.captureDesign(request)`**: global type augmentation for the command. It never fails the test over the design itself. A piece of the wrong size does fail it, because a clamped shot would be reviewed as a crop.
- **`Scroller` / `Measured`**: internal shapes for what scrolls and for what is measured before the first piece. `Measured` holds the scroller (null if the page can't scroll), the visible fixed elements (each with a `handle`), whether sticky elements repeat, input facts and headings.
- **`findScroller(win)`**: picks the element that scrolls the page.
  - An active overlay or temporary navigation drawer that fills the viewport scrolls inside itself, so its scroller is used.
  - Other overlays make the page one piece.
  - Otherwise the document scrolls, or the page is one piece if it fits the viewport.
- **`measure(win)`**: reads the page into a `Measured`.
  - It collects visible fixed elements that are on screen and stamps each with `data-design-capture-fixed`.
  - It sets `stickyRepeats` only for sticky elements not inside their own scroll container.
  - It also gathers inputs and headings.
- **`inputsOf` / `labelOf`**: collect form-control facts: label, type, `inputmode`, `autocomplete` and `enterkeyhint`.
- **`headingsOf`**: the visible `h1`–`h3` outline, with whitespace normalised.
- **`describeElement`, `isVisible`, `ownScroller`**: small DOM helpers. They give a findable name, check a box and `display`/`visibility`/`opacity`, and find the nearest self-scrolling ancestor.
- **`waitForVisibleImages()`**: retries until every on-screen `img` has finished loading, which covers lazy images.
- **`hideNonBands(bandHandles, handles)`**: injects a `<style>` (`data-testid="design-capture-hide"`) that sets `visibility: hidden` on fixed elements that are not bands. A toast therefore shows only in the first piece.
- The file continues past the visible portion with the per-piece shooting logic (its doc comment begins "Shoots one piece of the page"). The rest is not described here.

## Relationships
- **`scripts/e2e/shot-size.ts`**: provides `shotSizeProblem`, used to check that each piece is the viewport's size.
- **`scripts/e2e/viewports.ts`**: provides `VIEWPORTS` and the `ViewportName` type.
- **`scripts/audit/design-manual/scripts/manifest.ts`**: supplies the types `DesignShot`, `InputFact` and `PageGeometry`.
- **`scripts/audit/design-manual/scripts/capture-task.ts`**: supplies the `RecordShotRequest` and `StitchRequest` types. Its Node tasks stitch, tile and record what this command shoots.
- **`scripts/audit/design-manual/scripts/bands.ts`**: provides `bandsOf`, `stepsFor` and the `FixedBox` type. They decide which fixed elements are bands and how the page is stepped.
- **`scripts/audit/design-manual/scripts/capture-matrix.ts`**: provides `moduleOfSpec`. The matrix is also the source of the `id` in `CaptureRequest`.
- **`tests/support/e2e/e2e.ts`**: not referenced in the visible portion. By its graph position it is probably where this support file is loaded.
- **`src/modules/locales/tests/languages-list-actions.spec.ts`** and **`src/modules/tasks/views/TaskDetail.vue`**: no visible interaction in the shown portion.

## Notes
- The measurement stamps `data-design-capture-fixed` on elements. The hide style targets those stamps, not the original selectors.
- Fixed elements that are off screen are skipped. This includes the skip link and a closed temporary drawer that is translated away but keeps its box.
- Elements with `position: sticky` are never stamped or hidden. They only set `stickyRepeats`.
- Overlay detection relies on Vuetify class names (`.v-overlay--active`, `.v-navigation-drawer--temporary.v-navigation-drawer--active`, `.v-input`, `.v-field`, `.v-label`).
