---
source: tests/e2e/specs/journeys/fr13-a-slow-network.cy.ts
source_sha256: a7cb3674fc0236c33c3a6835644540bdd6fb783bf01ddb3871bbf34a5250b6f1
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-19T12:06:13.073732+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr13-a-slow-network.cy.ts

## Purpose
A Cypress end-to-end journey for requirement FR13, "A slow network". It delays server answers and clicks anyway. It checks that each control shows a busy state (disabled, with the corner activity indicator lit) and that no request is sent twice. It also checks that a quantity step the shopper walks away from still reaches the server. The file declares `// requires-module: cart, orders, products, wishlist`.

## Key elements
- `SLOW_MS` (1500): how long a response is held back, long enough to assert the busy state inside the window.
- `slow(method, pattern, alias)`: registers a `cy.intercept` that calls `response.setDelay(SLOW_MS)` on the response. The request itself is not delayed, so the backend has already done the work when the page hears back. The alias is used for `cy.wait` and for counting calls through `@alias.all`.
- `INDICATOR`: the selector `[data-test=activity-indicator]`. Its CSS `display` is read, not its fade.
- `expectIdle()` / `expectBusy()`: assert the indicator's `display` is `none` or `block`. `expectIdle` also makes sure the next wait belongs to the action under test.
- `firstLineQuantity()`: reads the first cart line's quantity from its `[role=status]` text. It parses the trailing number.
- The `describe` block has a single `it` with four `cy.step` stages:
  1. **Add to cart:** logs in as `user`, opens `product.rich` through `searchAndOpenProduct`, and slows `POST **/cart/items`. It asserts the button is disabled and the indicator busy, and that one request goes out.
  2. **Wishlist heart:** slows `DELETE **/wishlist/items/*`. It un-saves the product, expects the busy state, then expects the toggle text to change from "Saved" to "Save to wishlist". It asserts one request.
  3. **Cart steppers:** in one task, clicks `cart-increase` twice and then the "Products" header nav link, inside the 400 ms debounce. It expects a single `PATCH **/cart/items/*` with `quantity` equal to `before + 2`. After returning to the cart, it expects the quantity text to match the server's value.
  4. **Invoice:** visits `order.paid`, stubs the window-opening call with `cy.stubWindowOpen()` (aliased `@windowOpen`), and slows `GET **/orders/*/invoice`. It expects both the view and download buttons disabled, the stub called once, and one request.

## Relationships
- Imports `searchAndOpenProduct` from `tests/support/e2e/steps.ts` to find and open a product.

## Notes
- The test also calls custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.navigateTo`, `cy.goToCart`, `cy.step`, `cy.subjectId`, `cy.stubWindowOpen`). They are defined elsewhere and are not visible in this file.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The test deliberately omits "reload with a step still in the debounce window". The header comment says what a reload keeps is a product call (FR4) and nothing flushes on unload today.
- The stepper step has to do both clicks and the nav click in a single synchronous callback. That way the page is left while the debounce is still pending.
- `expectIdle()` is called before each slowed action. That keeps the earlier request's traffic and indicator from being mistaken for the current one.
