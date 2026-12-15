---
source: tests/e2e/specs/journeys/fr13-a-slow-network.cy.ts
generated_at: 2026-12-14T14:03:32.885153+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr13-a-slow-network.cy.ts

## Purpose
A single Cypress end-to-end journey (FR13) that simulates a slow network by delaying server responses. It checks that every control the shopper clicks while waiting shows it is busy, cannot fire a second request, and that a quantity step made and then abandoned by navigating away still reaches the server. It requires the modules `cart, orders, products, wishlist`.

## Key elements
- `SLOW_MS` (1500): how long each answer is held back, long enough to assert the busy state.
- `slow(method, pattern, alias)`: registers a `cy.intercept` that calls `response.setDelay(SLOW_MS)` and aliases the route, so the test can wait on it and count calls via `@alias.all`.
- `INDICATOR`: selector `[data-test=activity-indicator]` for the corner activity indicator.
- `expectIdle()` / `expectBusy()`: assert the indicator's CSS `display` is `none` / `block`. `display` is used because the fade is cosmetic.
- `firstLineQuantity()`: reads the quantity number from the first `[data-test=cart-item]`'s `[role=status]` text.
- The `describe` block has one long `it`, split into `cy.step` sections:
  1. **Add to cart**: the button is disabled and the indicator is busy while the `POST **/cart/items` is slow. Afterwards the button is re-enabled, the indicator is idle and exactly one request was made.
  2. **Wishlist heart**: with the product "Saved", a click on the toggle sends a slow `DELETE **/wishlist/items/*`. The toggle is disabled and busy, then shows "Save to wishlist" and is re-enabled. One request was made.
  3. **Cart steppers**: in a single task, two `cart-increase` clicks plus a click on the header "products" nav link, all inside the 400 ms debounce. The test then expects the location to be `/en/products` and exactly one `PATCH **/cart/items/*` with `quantity` equal to `before + 2`. Back on the cart, the line shows `Quantity: before+2`, read from the server.
  4. **Invoice**: on `/en/orders/<order.paid id>`, with the window-opening call stubbed (`cy.stubWindowOpen`, asserted through the `@windowOpen` alias), clicking view-invoice disables both the view and download buttons. After the slow `GET **/orders/*/invoice`, the stub was called once, the view button is re-enabled and one request was made.

## Relationships
- Imports `searchAndOpenProduct` from `tests/support/e2e/steps.ts` and calls it with `'product.rich'` to find and open that product from the products page.
- The other `cy.*` commands used (`cy.restore`, `cy.loginAs`, `cy.navigateTo`, `cy.goToCart`, `cy.step`, `cy.subjectId`, `cy.stubWindowOpen`) are not defined in this file or in `steps.ts`.

## Notes
- The delay is applied to the response, not the request, so the backend has finished the work by the time the page is told.
- A "reload with a step still in the debounce window" case is deliberately left out. What a reload keeps is a product decision (FR4), and nothing flushes on unload today.
- The stepper test dispatches the clicks synchronously through the DOM (`increase.click()` ×2, then the nav link) so they happen within the debounce window. Cypress's own click commands would be too slow for that.
- `expectIdle()` is called before each slow action, so that the following `cy.wait` is known to be for that action's own request.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
