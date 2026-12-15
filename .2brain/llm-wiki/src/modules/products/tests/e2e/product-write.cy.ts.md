---
source: src/modules/products/tests/e2e/product-write.cy.ts
source_sha256: 2a6849a04a1b31d2a1ecabbf0e454ea37f515d74bc1d0a9284926d48899dc3c9
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T12:23:20.862464+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/product-write.cy.ts

## Purpose
Cypress end-to-end spec for the multilingual product write surface (create and edit forms). It covers creating a product in two languages in one submit, removing one language while editing another in the same save, surfacing a validation error on an unselected language tab, and keeping the selected language when a swipe starts inside a title field on a touch screen.

## Key elements
- `unique()`: returns a timestamp-plus-random suffix so titles from concurrent specs don't collide.
- `describe('Product write surface')`: top-level suite. Its `beforeEach` visits `/en`, then calls `cy.restore()` and `cy.loginAs('admin')`.
- **create — two languages in one submit**: types an English title and a price, adds Italian through the `translation-tab-add` picker, and types an Italian title. It submits, then checks that `/en/products/{id}` and `/it/products/{id}` show the matching titles.
- **edit — remove a language and edit another in one save**: seeds a product with `cy.createProduct` in en, it and es. It edits the Spanish title and removes the Italian tab with `translation-tab-remove`, then saves. After `cy.reload()` it asserts that Italian is gone and the Spanish edit persisted.
- **validation — an error on an unselected tab**: blanks the Italian title, switches to English and submits. It then expects `translation-tab-error-badge` inside the Italian tab.
- **on a touch screen**: two tests (edit and create) call `applyViewport('phone')` and use `realSwipe('toLeft', { length: 120 })` starting in the English title input. They assert that the English tab keeps `aria-selected=true` and the title value is unchanged.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts`. It is used only in the touch-screen tests to switch to the `'phone'` viewport.

## Notes
- Type into `[data-test=translation-title-field] input`, not the `data-test` element. Vuetify puts `data-test` on the field wrapper, so typing at the wrapper can open the neighbouring language picker. `have.value` also needs the inner `input`.
- Panels are scoped by id (`#translation-panel-<lang>`) instead of `:visible`, because the `v-tabs-window` slide transition briefly leaves both panels looking visible.
- In the create test, the spec waits for `[data-test=translation-tab-add] input` to be focused before typing the Italian title. Vuetify returns focus to the select after its menu closes, and typing before that loses characters.
- The edit test uses three languages because English is the default and has no remove action. Italian is removed and Spanish is edited. The remove button acts on the active tab, so Italian is selected first.
- The touch-screen block must stay last. Touch emulation leaks into later tests in live Chromium and the desktop pointer is lost.
