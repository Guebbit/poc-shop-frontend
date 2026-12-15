---
source: tests/e2e/specs/journeys/cu32-my-transfer-was-never-paid.cy.ts
source_sha256: 96b136539772d5cf0f8e621eca5087a4a901fad5d8e0cef390ac82888d896c90
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:59:41.393447+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu32-my-transfer-was-never-paid.cy.ts

## Purpose
Cypress end-to-end "journey" (CU32) for a bank-transfer order that is never paid. The customer checks out by bank transfer and sees how long stock is held. The hold then expires, and the sweep cancels the order. The money arrives late, and the admin records it so the payment appears as money to hand back. It is a demo-only story. The mail, stock count and ledger row that follow the sweep are covered by the sweep's own integration test.

## Key elements
- `HOLD_HOURS` (168): the demo's bank-transfer hold, matching `NODE_BANK_TRANSFER_HOLD_HOURS`. The test asserts the cart shows `reserved for 168h`.
- `HOUR_MS`: one hour in milliseconds, used to compute the clock jump.
- `OrderLike`: a minimal `{ status: string }` type for typing `cy.apiAs` order responses.
- The single `it` runs these steps in order:
  1. The customer adds `product.rich`, picks pickup shipping and bank transfer, checks out, and reads the deadline and reference. The reference has whitespace stripped and is aliased as `@reference`.
  2. The admin finds the order on the awaiting-transfer filter of `/en/sales/orders`.
  3. `cy.travel` jumps the clock past the hold by 10 minutes, and `cy.runJob('sweep-reservations')` runs the sweep. The API then reports status `canceled`.
  4. The customer's order page shows no transfer-instructions panel, no pay button and no cancel button.
  5. The admin no longer sees the order on the awaiting list.
  6. Searching by the saved reference redirects to `/orders/{id}/edit`.
  7. The admin records an offline Bank transfer payment (`LATE-TRANSFER-1`) with no error.
  8. The payments page's attention tab shows "Money to hand back outside the system". The order's status is still `canceled`.

## Relationships
- Imports `addToCartFromStorefront` and `idFromLocation` from `tests/support/e2e/steps.ts`. The first adds the product to the cart, and the second reads the new order's id from the URL after checkout.
- Uses custom Cypress commands defined elsewhere (not in this file): `skipUnlessDemo`, `restore`, `loginAs`, `switchUser`, `goToCart`, `step`, `travel`, `runJob`, `apiAs`, `settleNetwork`.

## Notes
- The first line, `// requires-module: account, cart, delivery, inventory, orders, payments, products`, declares the modules the spec needs.
- `beforeEach` skips the spec unless the app is in demo mode. It visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Time is faked with `cy.travel`, and the sweep is triggered by hand with `cy.runJob`, not by waiting.
- The order id is only known after checkout, so everything after that point runs inside the `idFromLocation().then(...)` callback.
- Selectors are `data-test` attributes, and the UI text assertions are English.
