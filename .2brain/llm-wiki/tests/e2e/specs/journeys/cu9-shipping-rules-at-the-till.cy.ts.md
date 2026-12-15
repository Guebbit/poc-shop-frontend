---
source: tests/e2e/specs/journeys/cu9-shipping-rules-at-the-till.cy.ts
generated_at: 2026-12-14T14:02:25.423578+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu9-shipping-rules-at-the-till.cy.ts

## Purpose
A Cypress end-to-end journey ("CU9 · Shipping rules at the till") that walks a logged-in customer through the shop's delivery rules: standard shipping becomes free at a threshold, the picker only offers methods the basket fits, an over-weight method is refused with a fallback, pickup needs no shipping address, and an address in an unsupported country is refused at checkout. It checks the cart's (server's) answers, not just page rendering. Prices are read in cents off the screen. Nothing is paid, so card budgets are untouched.

## Key elements
- **Header `requires-module`**: `account, cart, delivery, inventory, orders, products`.
- **`beforeEach`**: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Single test** with five `cy.step` stages:
  1. **Free threshold**: logs in as `user`, adds `product.rich` and opens the cart. Selects standard shipping and asserts the shipping cost is above 0. After clicking `cart-increase`, it asserts the cost is 0 and the method label contains "free". The step is debounced, so the totals move after the request lands.
  2. **Weight refusal**: adds `product.heavy` through a POST to `/cart/items` while the page is open, so the express radio is stale. Clicking express shows "Your basket is too heavy for the chosen shipping method", and the picker falls back to standard.
  3. **After reload**: the cart has 2 items. Standard and pickup are offered, and express is not.
  4. **Unsupported country**: adds a French address ("Holiday", Rue Lepic, Paris) through the profile page. Selecting it with standard shipping and checking out shows "We don't ship to that address's country". The user stays on `/cart` with 2 items.
  5. **Pickup**: no shipping address picker and no "same as billing" picker. Checkout reaches `#order-target`, and the order shows a billing address but no shipping address. A final `GET /orders/:id` asserts `shippingAddress` is `undefined` and `billingAddress` is defined.

## Relationships
Imports four helpers from `tests/support/e2e/steps.ts`:
- `addToCartFromStorefront` adds a product by subject key.
- `shouldShowCents` asserts on a price read in cents from a selector.
- `fillAddressDialog` fills the address form.
- `idFromLocation` extracts the order id from the URL.

The test also calls custom Cypress commands (such as `cy.restore`, `cy.loginAs` and `cy.step`). They are not imported in this file, so it doesn't show where they are defined.

## Notes
- The module comment names the server error codes `CART_SHIPPING_METHOD_WEIGHT` and `CART_SHIP_TO_COUNTRY_NOT_SUPPORTED`. The test asserts on the user-facing messages, not the codes.
- The heavy product is deliberately added through the API so the page offers a method the server then rejects.
- Selectors use `data-test` attributes.
