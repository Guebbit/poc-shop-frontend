---
source: tests/e2e/specs/journeys/fr10-i-added-to-cart-as-a-guest.cy.ts
source_sha256: 4664a478bec79fd434be09dba58c66b408b48b7a6af156430b648eb46b06625b
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:02:49.676662+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr10-i-added-to-cart-as-a-guest.cy.ts

## Purpose
Cypress end-to-end journey for requirement FR10: a guest can add a product to a browser-held cart but is told checkout needs an account. Logging in or signing up from the app bar must carry a `continue=<product path>` return address, so the visitor ends up back on that product rather than on the home page. The file declares `// requires-module: account, cart, products`.

## Key elements
- `NEWCOMER` / `NEWCOMER_PASSWORD`: credentials used for the sign-up leg of the story (the password is noted as meeting the strength rule).
- `describe('FR10 · …')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, and clears the `user` account's cart via `cy.apiAs('user', 'DELETE', '/cart/items')`, so any cart line must come from this story.
- A single `it` that uses `cy.subjectProduct('product.inStock')` and walks these steps, labelled with `cy.step`:
  1. As a guest on `/en/products/<id>`, `#product-target` exists, `[data-test=add-to-cart]` is enabled, and the text "Sign in to check out" is shown.
  2. Clicking `[data-test=nav-login-link]` opens `#login-page`, and the decoded query string contains `continue=<productPath>`.
  3. Logging in with `cy.accountOf('user')` credentials returns to the product path. `addOpenProductToCart()` adds it, and `cy.goToCart()` shows a `[data-test=cart-item]` containing the product title.
  4. After `cy.logout()` and revisiting the product, clicking `header a[href^="/en/signup"]` opens `#signup-page` with the same `continue=` parameter.
  5. `fillSignupForm(NEWCOMER, NEWCOMER_PASSWORD)` lands on the product path with `#product-target` present.

## Relationships
- Imports `addOpenProductToCart` and `fillSignupForm` from `tests/support/e2e/steps.ts`, which provides the reusable add-to-cart and signup-form steps.

## Notes
- Logging out lands on Home, so the test revisits the product page before testing the sign-up link.
- Login form fields are filled by `[type=email]` and `[type=password]` selectors and submitted with `cy.get('form').submit()`.
