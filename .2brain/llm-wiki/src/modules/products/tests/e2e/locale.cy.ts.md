---
source: src/modules/products/tests/e2e/locale.cy.ts
source_sha256: 690fda9bb502bc676d18cdc51a548c07b0eb81a81f17c1cd107ddd1592a40611
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:23:06.532818+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/locale.cy.ts

## Purpose
Cypress end-to-end tests that cover the products module's part of the locale (language switching) layer. They live with the module rather than in the central locale spec because both cases depend on product-specific data, not just on a choice of page.

## Key elements
- **`describe('switching language drops and refetches locale-sensitive stores')`**: has one test. It creates a product with English and Italian titles through `cy.createProduct`. It visits `/en/products/:id` and switches to Italian through `[data-test=language-switcher]` and `language-option-it`. It asserts the Italian title shows and the English one is gone. It then switches back to English and asserts the reverse. This guards the `useProductsStore` cache, which is keyed by product id only and scoped by locale through `dependsOn`. The cache must be dropped and refetched on the switch itself, not only on navigation.
- **`describe('a locale only the API has')`**: covers `es`, a language that is in no `.env` list and has no bundled `es` locale file. It has two tests:
  - *Activates, with per-key fallback*: visits `/es/products`. It expects `#products-list-page` to exist and `<html lang="es">`. The `h1` should contain "Catálogo de productos" and a "Restablecer" button should exist. The search button should still read "Search" in English.
  - *Runtime download*: starts on `/en` and asserts that no `/locales/es/messages` resource has been loaded. It raises the resource timing buffer size to 10,000 entries. It picks Spanish in the switcher, then asserts `lang="es"`, a URL containing `/es`, and at least one `/locales/es/messages` entry in `performance.getEntriesByType('resource')`.
- Each `describe` has a `beforeEach` that runs `cy.visit('/en')` and then `cy.restore()`.

## Relationships
No graph neighbors are listed, and the file has no imports. It runs against the live app and a paired backend. The Spanish test depends on Spanish overrides seeded by that backend.

## Notes
- The Spanish test depends on the backend's seeded demo data. Moving it to a core page would also require reseeding that data.
- The download is checked through browser resource timing rather than `cy.intercept`. This means the check cannot pass on an interception the app never performed.
- The resource timing buffer is enlarged because the dev server's module loads would otherwise fill the default 250-entry buffer and drop the entry the test looks for.
- Titles use `Date.now()` so the data is unique per run.
