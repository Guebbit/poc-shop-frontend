---
source: tests/e2e/specs/journeys/bo2-an-expired-hold-serves-the-waiting-buyer.cy.ts
source_sha256: b30f30313fca27657ad7085b3c3891cd0de72ec44fa4c75864300219dc0e5678
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:53:29.471434+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/bo2-an-expired-hold-serves-the-waiting-buyer.cy.ts

## Purpose
A Cypress end-to-end "journey" spec (BO2) for a backorder scenario. One buyer holds the last unit of a product and never pays. A second buyer (the admin) backorders the same product and pays, so their claim waits. When the first hold expires and the reservation sweep runs, the freed unit should go to the buyer who paid, not to a new stranger. The spec is demo-only. It states that it was written against the live pages and has not yet been run in a browser, so its selectors may need adjusting.

## Key elements
- **Module header** `// requires-module: account, cart, inventory, orders, products`: lists the modules the spec needs.
- **`HOUR_MS`**: one hour in milliseconds, used for the clock jump.
- **`unique()`**: returns a per-run suffix built from `Date.now()` and a random number. It keeps the product title from colliding with other specs on the same backend.
- **`OrderLike`**: the slice of an order the spec reads (`id`).
- **`DeliveryLike`**: the slice of the delivery view the spec reads (`items` with `status` and optional `holdReason`).
- **`describe` / `it`**: the single test, "hands the freed unit to the buyer who paid, oldest payment first". Its steps are:
  1. As `editor`, create a backorder-enabled product. As `admin`, set `backorderLimit: 1` and receive 1 unit of stock.
  2. As `user`, add the item to the cart, set the `pickup` shipping method, and check out. This is the hold that is never paid.
  3. As `admin`, add the same product, set `pickup` shipping, check out, and pay by `cash`. This is the waiting backorder.
  4. Jump the clock forward 24 hours and run the `sweep-reservations` job.
  5. Poll `GET /orders/{waitingId}/fulfillment-orders` until it has at least one item and none are `on_hold`.

## Relationships
- Imports `checkoutAs` and `eventually` from `tests/support/e2e/steps.ts`. `checkoutAs<OrderLike>(role)` places the order for a role and yields it. `eventually(fetch, predicate)` polls the fulfillment view until the predicate holds.

## Notes
- `beforeEach` skips the spec unless demo mode is on. It then visits `/en`, restores state, and visits `/en` again.
- The spec also relies on custom Cypress commands (`cy.skipUnlessDemo`, `cy.restore`, `cy.step`, `cy.apiAs`, `cy.travel`, `cy.runJob`). They are not defined in this file or in the provided content.
- Time is faked with a clock jump, and the sweep is triggered by hand. Nothing waits for a real hold timeout.
- The assertion only checks that the paid order's fulfillment items are no longer `on_hold`. The "oldest payment first" part of the test title is not asserted beyond this single waiting order. `holdReason` is declared on `DeliveryLike` but never read.
