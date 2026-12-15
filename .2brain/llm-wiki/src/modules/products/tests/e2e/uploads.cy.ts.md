---
source: src/modules/products/tests/e2e/uploads.cy.ts
source_sha256: 1f102b53ba3c648ffb10418f050d6b46edf946de864e0455efb146646bd0d10b
context_sha256: c194cc8f57bff4c4b7369a72fe522c18e4656d3a5868d3088131f949276d0081
generated_at: 2026-12-14T12:24:21.965100+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/uploads.cy.ts

## Purpose
Cypress end-to-end spec for image upload through the products module's forms (edit and create), plus a "Live backend" block that reuses the hydrated edit form. It lives in the module rather than in the central `tests/e2e/specs/uploads.cy.ts` because it exercises the shared upload mechanism (`FormImageUpload.vue`, `multer`, the digest/thumbnail worker) through a product form. The central file keeps basic upload coverage for builds with no catalogue.

## Key elements
- **`THUMBNAIL_PATH`**: regex for the thumbnail sibling of `UPLOAD_PATH`. It allows an optional API host prefix and matches `/images/thumbs/v1/<name>.webp`.
- **`toFetchableUrl(path, apiUrl)`**: prepends `apiUrl` only when the path isn't already absolute, which avoids a doubled origin.
- **`expectNoPendingLocalPreview()`**: asserts no `img[alt="Image preview"]` has a `blob:` `src`. It checks for "no blob URL" instead of "no image", because seeded products can already have an image.
- **`openHydratedProductEditForm()`**: gets an in-stock product via `cy.subjectProduct('product.inStock')` and visits `/en/products/:id/edit`. It waits until `[data-test=translation-title-field] input` has the product's title. `#product-edit-page` exists before hydration, so it is not a usable readiness gate.
- **`typeTitle(title)`**: types into the active language tab's title field, found by `data-test`.
- **`selectSampleImage()`**: selects `tests/e2e/fixtures/sample-image.png` on `input[type=file]` with `force: true`, since Vuetify hides the real input.
- **`describe('Image upload')`**: its `beforeEach` visits `/en` and calls `cy.restore()`. It contains these groups:
  - **Product edit** (logs in as admin and opens the hydrated edit form). It covers:
    - the `accept` attribute (`image/png,image/jpeg,image/webp`);
    - an immediate `blob:` preview;
    - the upload round trip, which polls for a served image `src` matching `UPLOAD_PATH`;
    - the blob being dropped after save and the file input cleared;
    - rejecting a wrong-type file (`not-an-image.txt`) with no PATCH/PUT/POST to `/products/**`, checked with `cy.intercept` and `@productWrite.all`;
    - saving a plain field edit without an image.
  - **Product create** (logs in as admin and visits `/en/products/create`). It covers:
    - `products/create` not being mistaken for a product id;
    - creating with an image;
    - creating without one (the JSON branch);
    - validation errors on an empty title.
  - **Live profile only**: begins after the shown excerpt. Its leading comment says it covers the real pipeline (multer `fileFilter`, the magic-byte re-check in `identifyImageFile()`, the random stored name, and `express.static` serving `public/`).

## Relationships
- Imports `pollForImageSource` and `UPLOAD_PATH` from `tests/support/e2e/images.ts`. The upload test uses them to reload and poll until the preview `src` matches the served-image path.

## Notes
- Multipart upload is not asserted with `cy.intercept`. The test checks the outcome instead: the preview `src` becomes a server path, which only happens if a `File` part arrived.
- Title fields are selected by `data-test` plus ` input` and never as "the first text input". The tab bar's "add language" `v-select` renders as a text input ahead of the form and would swallow typed text.
- With a broker, the first response is a pending placeholder and nothing re-fetches by itself, so the poll reloads the page between reads. The demo profile digests inline.
- `THUMBNAIL_PATH` and `toFetchableUrl` are defined in the visible portion. They are presumably used by the live-profile tests, which are not shown.
