---
source: src/modules/cart/tests/e2e/touch.cy.ts
source_sha256: 223d3ca35e647353e823c97c23c0505dcc5f7be6be97aa5453977cd23bf0c29f
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T11:01:30.093246+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/touch.cy.ts

## Purpose
Cypress end-to-end test for the cart module's touch contract: tapping the pinned cart entry navigates to the cart. It lives in the cart module rather than the shell's `tests/e2e/specs/touch.cy.ts` because the cart is what pins the entry, so a build without the cart has nothing to tap.

## Key elements
- `SHOWN_TOOLTIP` — selector `.v-tooltip.v-overlay--active .v-overlay__content`. It matches a visible Vuetify tooltip by its active class, because tooltip content has `pointer-events: none`.
- `describe('cart touch')` with one test, "goes to the cart by a tap on the pinned entry and leaves no tooltip behind":
  1. `cy.loginAs('user')`, then `cy.visit('/en')`.
  2. `applyViewport('phone')`, then waits for an `h1`.
  3. `.tap()` on the first `[data-test^=pinned-]` element.
  4. Asserts the pathname matches `/cart/`, an `h1` exists, and `SHOWN_TOOLTIP` does not exist.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts` and calls it with `'phone'` to set up the phone viewport for the tap.
- Uses the custom Cypress commands `loginAs` and `tap`. Their definitions are not in this file.

## Notes
- The tooltip check guards against a tap leaving a tooltip open, a common touch-hover side effect.
- The test selects the first pinned entry by the `data-test` prefix `pinned-`, so it does not depend on a specific entry name.
