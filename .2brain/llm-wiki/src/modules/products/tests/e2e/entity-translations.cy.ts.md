---
source: src/modules/products/tests/e2e/entity-translations.cy.ts
source_sha256: 87310381bd64da375746e2eeb45632e7fa3a730199c879143008e9ba5503f0db
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T12:22:34.169682+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/entity-translations.cy.ts

## Purpose
Cypress end-to-end tests for the generic admin translation screen (`/locales/translations/product/:id`). An admin edits a product's translation and the tests check that the change appears on the storefront after a fresh page load. This covers the whole cache-invalidation path, not just store state. It also covers navigation to the screen and swipe behavior on a phone viewport.

## Key elements
- **`describe('Entity translations — the generic admin door')`**: the top-level suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then runs `cy.loginAs('admin')`. The admin holds the same `update:Translation` key an editor would.
- **Test: "an edited translation reaches the storefront"**:
  - Seeds a product with an `it` title through `cy.createProduct`.
  - Opens the translation screen and clicks the `it` tab.
  - Clears and retypes the title in `#translation-panel-it`, then clicks save.
  - Expects the "Translations saved" text.
  - Visits `/it/products/:id` and asserts that the edited title exists and the original does not.
- **Test: "reaches the screen from the product edit page"**: on `/en/products/:id/edit`, clicking `[data-test=translations-link]` should lead to a URL containing `/locales/translations/product/:id`. It also expects `#entity-translations-page` to exist.
- **Nested `describe('on a touch screen')`**: has one test, "keeps the language when a swipe starts inside a field".
  - Seeds `es` and `it` translations and calls `applyViewport('phone')`.
  - Asserts that the `es` tab is selected, because rows are sorted by locale and Spanish opens first.
  - Reads the `es` title textarea's value and runs `realSwipe('toLeft', { length: 120 })` on it.
  - Asserts that the `es` tab is still selected and the textarea value is unchanged.
- **Selectors used**: `translation-tab-<locale>`, `#translation-panel-<locale>`, `entity-translation-field` with `data-field`, `entity-translations-save`, `translations-link`.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts`. Only the touch-screen test uses it, to switch to the `'phone'` viewport.
- Relies on custom Cypress commands (`restore`, `loginAs`, `createProduct`) and on `realSwipe`. These are not defined in this file, and no other file here is shown to define them.

## Notes
- Field selectors are scoped to the panel id (`#translation-panel-it`) and do not use `:visible`. `v-tabs-window` keeps every locale's fields in the DOM. During the tab transition both panels would match `:visible`, and `cy.type()` rejects a subject with two elements.
- The `it` row is seeded with only a title. `description` also renders, blank, so the test targets `data-field=title`.
- The touch-screen `describe` must stay last in the file. Touch emulation leaks into later tests in live Chromium and the desktop pointer is lost.
- The default locale has no tab, because it is the product's own text. The swipe test seeds two other languages for that reason.
- Titles include `Date.now()` so each run uses unique data.
