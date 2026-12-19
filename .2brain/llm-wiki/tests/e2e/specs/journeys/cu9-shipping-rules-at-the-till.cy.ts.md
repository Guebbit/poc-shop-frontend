---
source: tests/e2e/specs/journeys/cu9-shipping-rules-at-the-till.cy.ts
source_sha256: 24ec228c149f840b1bda348105ea4de54705d130b3733e669b727d645540a778
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-19T12:05:58.803874+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu9-shipping-rules-at-the-till.cy.ts

## Purpose
A single Cypress end-to-end journey ("CU9 · Shipping rules at the till") that checks each delivery rule the shop applies from the customer's side. It covers the free-shipping threshold, the weight limit per method, pickup needing no shipping address, and refusal of addresses outside the ship-to countries. Prices are read in cents off the screen. Refusals come from the server (`CART_SHIPPING_METHOD_WEIGHT`, `CART_SHIP_TO_COUNTRY_NOT_SUPPORTED`). Nothing is paid, so card budgets are untouched.

## Key elements
- **File header `requires-module`**: `account, cart, delivery, inventory, orders, products`.
- **`describe('CU9 · Shipping rules at the till')`**: `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **One long `it(...)`**, split by `cy.step(...)` into stages:
  1. **Free threshold**: logs in as `user`, adds `product.rich`, and picks standard shipping. Shipping cost is above 0 for one item. After `cart-increase` it is 0 and the standard option shows "free".
  2. **Weight refusal**: express exists in the picker. `product.heavy` is added through `cy.apiAs('user', 'POST', '/cart/items', ...)` behind the open page's back, so the express radio is stale. Clicking express shows "Your basket is too heavy for the chosen shipping method". The picker falls back to standard being checked and express unchecked.
  3. **Reload**: the cart has 2 items. Standard and pickup are offered, and express is not.
  4. **Unsupported country**: adds a French address ("Holiday", Paris) from the profile page. Selecting it with standard shipping and checking out shows "We don't ship to that address's country". The user stays on `/cart` with 2 items.
  5. **Pickup**: no shipping address picker and no "same as billing" picker. Checkout reaches `#order-target`, and the order page shows a billing address but no shipping address. A final `GET /orders/:id` asserts `shippingAddress` is `undefined` and `billingAddress` is defined.

## Relationships
- Imports four helpers from `tests/support/e2e/steps.ts`:
  - `addToCartFromStorefront`: adds a product to the cart.
  - `shouldShowCents`: asserts on a price read in cents from a selector.
  - `fillAddressDialog`: fills the address form.
  - `idFromLocation`: gets the order id from the URL.

## Notes
- The test depends on a stale page: the express radio must still be on screen when the heavy item is added through the API. Don't reload before that click.
- The comment in the file says the quantity step is debounced, so the totals assertion waits for the request to land.
- Selectors rely on `data-test` attributes, and the refusal checks match user-visible message text.
