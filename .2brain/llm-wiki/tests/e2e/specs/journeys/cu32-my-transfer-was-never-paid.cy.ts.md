---
source: tests/e2e/specs/journeys/cu32-my-transfer-was-never-paid.cy.ts
source_sha256: 2317b8cf4a652262d929046202083bb63f0ee4d696dcb4bb1e8bbabbd6353fcc
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-19T12:05:45.513538+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu32-my-transfer-was-never-paid.cy.ts

## Purpose
Cypress end-to-end journey "CU32 · My transfer was never paid". A customer checks out by bank transfer, the hold on the stock expires with no money received, and the sweep cancels the order. The money then arrives late, and the admin records it. The payments page then lists it as money to hand back. It is demo-only. The follow-on effects (mail, stock count, ledger row) are left to the sweep's integration test.

## Key elements
- `HOLD_HOURS` (168): the demo's bank-transfer hold, mirroring `NODE_BANK_TRANSFER_HOLD_HOURS`. It is also asserted in the checkout UI text (`reserved for 168h`).
- `HOUR_MS`: one hour in milliseconds, used for the clock jump.
- `OrderLike`: a minimal interface (`status: string`) for typing API order responses.
- The single `it` runs these steps:
  1. As `user`, add `product.rich` to the cart, pick pickup shipping and bank transfer, and check out. It reads the transfer deadline and the reference, which is whitespace-stripped and aliased as `@reference`.
  2. As `admin`, confirm the order appears under the awaiting-transfer filter on `/en/sales/orders`.
  3. Jump the clock past the hold by 10 extra minutes with `cy.travel`, run `cy.runJob('sweep-reservations')`, and assert via the API that the status is `canceled`.
  4. As `user`, confirm the order page shows no transfer instructions, no payment submit and no cancel button.
  5. As `admin`, confirm the order has left the awaiting-transfer list.
  6. Search by the reference, which lands on `/orders/{id}/edit`. Record an offline "Bank transfer" payment with reference `LATE-TRANSFER-1`.
  7. On the payments page's attention tab, filter by "Money to hand back outside the system" and confirm it is listed. The order stays `canceled`.

## Relationships
- Imports `addToCartFromStorefront` and `idFromLocation` from `tests/support/e2e/steps.ts`. The first adds the product to the cart from the storefront. The second extracts the order id from the post-checkout URL, and the rest of the test runs inside that callback.
- Relies on custom Cypress commands defined elsewhere in the support code: `skipUnlessDemo`, `restore`, `loginAs`, `switchUser`, `goToCart`, `step`, `travel`, `runJob`, `apiAs`, `settleNetwork` and `pickOption`.

## Notes
- The file header declares `requires-module: account, cart, delivery, inventory, orders, payments, products`.
- `beforeEach` skips the test unless demo mode is on. It visits `/en`, restores state with `cy.restore()`, then visits `/en` again.
- Time is faked with `cy.travel` and the sweep is triggered manually, so the test doesn't wait on real time or a scheduler.
- The test selects elements by `data-test` attributes.
