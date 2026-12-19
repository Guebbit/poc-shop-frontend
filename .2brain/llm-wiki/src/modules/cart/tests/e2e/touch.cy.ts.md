---
source: src/modules/cart/tests/e2e/touch.cy.ts
source_sha256: 108860f962f8a12ae1dbccac4f1a042b6eedff4ca60d2c6c95cd0fc686bdc97e
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-19T11:22:50.363615+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/touch.cy.ts

## Purpose
Cypress end-to-end test for the cart module's touch contract: tapping the pinned entry navigates to the cart. It lives in the cart module, not the shell's `tests/e2e/specs/touch.cy.ts`, because the cart is the module that pins that entry, so a build without the cart has nothing to tap. The file's header comment points to a document on how touch is emulated.

## Key elements
- `SHOWN_TOOLTIP`: selector `.v-tooltip.v-overlay--active .v-overlay__content`. It matches a visible Vuetify tooltip by its active class, because tooltip content has `pointer-events: none`.
- `describe('cart touch')`: the test suite.
  - `beforeEach`: visits `/en`, then calls `cy.restore()`.
  - Test "goes to the cart by a tap on the pinned entry and leaves no tooltip behind":
    1. Logs in with `cy.loginAs('user')`.
    2. Revisits `/en` and applies the `'phone'` viewport.
    3. Waits for an `h1` to exist.
    4. Taps the first `[data-test^=pinned-]` element with `.tap()`.
    5. Asserts the pathname matches `/cart/`, an `h1` exists, and `SHOWN_TOOLTIP` does not exist.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts` and uses it to switch to the `'phone'` viewport before tapping.

## Notes
- The tooltip assertion checks that a tap doesn't leave a tooltip open after navigating.
- The pinned entry is matched by the `data-test` prefix `pinned-`, and the test takes the first match.
- The test also uses the Cypress commands `cy.restore`, `cy.loginAs` and `.tap()`. Their definitions are not in this file.
