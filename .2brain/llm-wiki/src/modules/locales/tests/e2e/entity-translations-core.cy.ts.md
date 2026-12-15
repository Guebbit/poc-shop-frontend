---
source: src/modules/locales/tests/e2e/entity-translations-core.cy.ts
source_sha256: 4981217dfa685771ae99f0cd5611a4cea85a83210a07e58bb8a73ac6dcdda632
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T11:26:40.118748+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/e2e/entity-translations-core.cy.ts

## Purpose
Cypress end-to-end tests for the generic translation admin screen, exercised on a `note`, the one translatable subject every tier ships. They check that an edited translation shows up on the note's own page, that a stale translation is flagged, and that a swipe inside a field doesn't change the selected language. The product-specific twin (`src/modules/products/tests/e2e/entity-translations.cy.ts`) covers the storefront and the link from the product edit page.

## Key elements
- `describe('Entity translations on a note — the generic admin door')`: the top-level suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, and logs in with `cy.loginAs('admin')`.
- **"an edited translation reaches the note page"**:
  - Creates a note and seeds an `it` translation.
  - Opens `/en/notes/:id` and clicks `[data-test=note-translations]`.
  - Switches to the `it` tab, clears and retypes the title field, and clicks `entity-translations-save`.
  - Expects the "Translations saved" text.
  - Visits `/it/notes/:id` and expects the new title to be present and the old one absent.
- **"marks a translation outdated once the note's own title changes"**:
  - Seeds an `it` translation, then PATCHes the note's title through `cy.apiAs('admin', ...)`.
  - Opens `/en/locales/translations/note/:id`, selects the `it` tab, and expects `[data-test=entity-translation-outdated]` inside `#translation-panel-it`.
- Nested `describe('on a touch screen')`, with the test **"keeps the language when a swipe starts inside a field"**:
  - Seeds `es` and `it` translations.
  - Calls `applyViewport('phone')` and visits the translations screen.
  - Asserts the `es` tab has `aria-selected=true`.
  - Reads the title textarea value, then runs `realSwipe('toLeft', { length: 120 })` on it.
  - Asserts the `es` tab is still selected and the textarea value is unchanged.
- Custom commands used: `cy.createNote`, `cy.seedNoteTranslations`, `cy.apiAs`, `cy.restore`, `cy.loginAs`, `realSwipe`. None are defined in this file.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts`. It is used only in the touch-screen test, to switch to the `'phone'` viewport.

## Notes
- The touch-screen block must stay last. The in-file comment says touch emulation leaks into later tests in live Chromium (the desktop pointer is lost).
- Field selectors are scoped to `#translation-panel-<locale>` rather than using `:visible`. The comment explains that every open locale's fields stay in the DOM, so `:visible` races the tab transition.
- The default locale has no tab on this screen, because it is the note's own text. In the swipe test, Spanish opens first because rows come back sorted by locale.
- Titles include `Date.now()` so each run uses unique values.
