---
source: tests/e2e/specs/journeys/fr4-reload-in-the-middle-of-checkout.cy.ts
source_sha256: 9fd6786b127a8e3affd5176eeb9d46077abf788db124cc20aaa6d72aa05d64e1
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:06:22.519545+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr4-reload-in-the-middle-of-checkout.cy.ts

## Purpose
Cypress end-to-end journey "FR4 · Reload in the middle of checkout". It checks that a reload during checkout loses nothing: server-held state (delivery method, default address, cart lines) comes back, and so does browser-only state (note, payment choice, a non-default address, a pending quantity click). Checkout must then place exactly one order with the choices the customer saw, and logging out must leave no draft behind. The file declares `// requires-module: account, cart, delivery, orders, products`.

## Key elements
- `OrderLike` / `OrdersPage`: minimal local types for the order fields (`notes`, `paymentMethod`, `shippingMethod`, `shippingAddress.city`) and the order-search page the tests read.
- `orderCount()`: POSTs `/orders/search` as `user` and returns `meta.totalItems` (falling back to `items.length`). Used to assert that exactly one order is added.
- `beforeEach`: visits `/en`, calls `cy.restore()`, empties the user's cart via `DELETE /cart/items`, and visits again.
- Test 1 (server state): adds one in-stock product via API, picks standard shipping (waits for the `PUT **/cart/shipping-method` save), reloads, and asserts that the line, the checked method and the one pre-selected address persist. It then checks out and verifies the order's method is `standard`, the address has a city, the order count rose by exactly 1, and the cart is empty.
- Test 2 (browser state): creates a second "Work" address (Bologna) through `POST /account/addresses`, then picks that address, `bank_transfer` payment and a note. It clicks `cart-increase` and calls `location.reload()` in the same tick, so the 400 ms debounce cannot elapse. It polls the cart with `eventually` until the quantity is 2 and checks that the note, payment, address and method are restored. It then logs out, asserts that no `sessionStorage` keys start with `checkout-draft:`, logs in again and checks that the note is empty. Finally it re-enters the choices, reloads, checks out, and asserts the order has the note, `bank_transfer` and the city `Bologna`, with no draft keys left.

## Relationships
- Imports `eventually` from `tests/support/e2e/steps.ts`, which test 2 uses to poll the cart until the keepalive quantity update has landed.

## Notes
- The quantity click and the reload are issued together inside `cy.window().then(...)`. The test relies on the page sending the step on `pagehide` (a keepalive request), which can land after the reload starts, hence the polling.
- Draft state lives in `sessionStorage` under keys prefixed `checkout-draft:`. The test asserts these are cleared both on logout and after a successful order.
- Radio and checkbox inputs are checked with `{ force: true }`. The default address is not used for the picked-address check, because the picker would restore it on its own.
- `shippingMethod` on an order may be a string or an object with an `id`, and the test handles both.
