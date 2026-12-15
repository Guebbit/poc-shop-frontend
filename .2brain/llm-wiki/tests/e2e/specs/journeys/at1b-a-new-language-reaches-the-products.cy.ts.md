---
source: tests/e2e/specs/journeys/at1b-a-new-language-reaches-the-products.cy.ts
source_sha256: 8d3982431c41bc071a77475cb233928258757764056f90c58647af967c91b051
context_sha256: 5674bf93be168d45eabc78afb8bb056938dca1e2d28fc0deeaf859c431d04319
generated_at: 2026-12-14T13:50:01.093335+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at1b-a-new-language-reaches-the-products.cy.ts

## Purpose
A Cypress end-to-end journey (AT1b, the shop half of AT1) showing how a newly registered language reaches products. An editor registers German and switches it on. The test then checks that the default language (`en`) is the product itself and never a translation. It also checks that German text drafted while German is off is visible to an editor's preview, hidden from a guest, and served on the product page once German is back on. The story belongs to the editor, who holds every `locales.any.*` key. The file is tagged `requires-module: locales, products`.

## Key elements
- `TAG` (`'de'`): the language tag under test. The seed doesn't know it and the app ships no file for it.
- `describe('AT1b · A new language reaches the products')`: contains a single test, "drafts product text while the language is off, and serves it once it is on".
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Test flow, in `cy.step` stages:
  1. The editor logs in and POSTs `/locales` with German registered as `active: true`.
  2. A product is created with `cy.createProduct`. The translations page `/en/locales/translations/product/:id` has no `translation-tab-en` tab. A PATCH of the `en` translation returns 422, and the product title is unchanged.
  3. German is deactivated through the locales UI (`row-deactivate`, then `row-activate` appears). A PATCH of the `de` title "Hundekorb 2" returns 200.
  4. The editor views `/en` and opens the language switcher, which shows `language-draft-de`. `/de/products/:id` shows "Hundekorb 2".
  5. A guest request through the `guestApi` task, sent with `Accept-Language: de`, gets a title other than "Hundekorb 2" and `content-language: en`.
  6. German is re-activated, and `/de/products/:id` shows "Hundekorb 2".

## Relationships
- Imports `loginDevice` and `requestAsDevice` from `tests/support/e2e/harness.ts`. They make the raw PATCH calls as the editor's device so the test can assert on status codes (422 and 200).

## Notes
- The language has rows but no deployed file, and it is still served: one language per request.
- Inactive languages are left out of public reads. The editor preview marks them as drafts in the switcher.
- The guest check uses the `guestApi` task rather than an authenticated API call. It asserts both the fallback body and the `content-language` header.
- The product title is made unique with `Date.now()`.
