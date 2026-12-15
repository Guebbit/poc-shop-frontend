---
source: tests/e2e/specs/journeys/cu4b-a-slow-opening-cart-read.cy.ts
source_sha256: b683280b2824eef9916c5f023c28f1f018a7ff6fe57cf115dabb90debdccd0fd
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:00:47.687271+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu4b-a-slow-opening-cart-read.cy.ts

## Purpose
A Cypress end-to-end journey (CU4b) that checks the cart page stays consistent when the `GET /cart` read it opened with is slow. A customer adds a product, opens the cart through the app bar (a route change, not a reload), and picks a delivery method while that read is still pending. The radio must show what the server holds, whatever order the answers arrive in, and "Place order" must stay enabled.

## Key elements
- `holdAnswers(method, url, alias, delayMs)`: registers a `cy.intercept` that lets the real backend answer, then delays the response with `response.setDelay(delayMs)`. It aliases the route so tests can `cy.wait` on it.
- Test 1, "keeps the delivery method picked while the opening read was still out":
  - The opening `GET **/cart` is held for 2000 ms.
  - The test picks `shipping-method-pickup` right after opening the cart page.
  - It asserts the radio is checked both before and after `@openingRead` answers.
  - It asserts `cart-checkout` is not disabled.
- Test 2, "keeps the pick when the read answers first, with no method, and the pick answers last":
  - The `GET **/cart` read is held for 1000 ms.
  - The `PUT **/cart/shipping-method` pick is held for 3000 ms.
  - The radio must stay checked after the read answers (`@openingRead`) and after the pick answers (`@pick`).
  - Checkout must remain enabled.
- `beforeEach`: visits `/en`, restores state, then visits `/en` again.

## Relationships
- Imports `addToCartFromStorefront` from `tests/support/e2e/steps.ts`. Both tests call it after logging in, so the cart store holds a cart before the cart page is opened.

## Notes
- The file header declares `// requires-module: account, cart, inventory, products`.
- Delays are injected on purpose, but the backend really answers every request. Nothing is mocked.
- The `GET` alias is `openingRead` in both tests. Opening the cart page from the app bar is meant to draw immediately from the cart store, so the picker is clickable while the read is outstanding.
- The two cases cover the two orderings: read slower than the pick, and pick slower than the read. In the second, the older read must not wipe the radio and the newer pick answer must not be lost.
