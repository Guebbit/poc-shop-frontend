---
source: tests/e2e/specs/journeys/op21-stock-counters-follow-an-order.cy.ts
source_sha256: 5d7c2f1bef8098139089ce9a93481c12e27c64233e503ce6342d6ce7ce336876
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:13:14.865635+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op21-stock-counters-follow-an-order.cy.ts

## Purpose
A Cypress end-to-end journey (OP21) that follows one product with five units of stock through an order lifecycle. It checks that the inventory board's on-hand, reserved and available counts, the movement ledger, and a guest's cached product page all reflect each step: reserve, pay, cancel/release, write-off, and ship. The file declares `requires-module: account, cart, inventory, orders, payments, products`.

## Key elements
- `SHELF`, `FIRST_ORDER`, `SECOND_ORDER`: constants for the starting stock (5) and the quantities of the two orders (2 and 1).
- `Counts`: tuple type `[onHand, reserved, available]` for what the board shows.
- `OrderLike`: minimal `{ id: string }` shape of the checkout result.
- `pickLedgerProduct(title)`: selects a product in the ledger's autocomplete filter. It clears the field first because the filter initially holds "All products".
- `boardShows(title, expected)`: reloads `/en/inventory` and asserts the product's row has the expected three counts, read from table cells 1–3.
- `adjustBy(title, delta, note)`: fills and submits the inventory adjustment form (product, delta, note). The caller waits for the response.
- `placeOrder(productId, quantity)`: as `user`, adds the item to the cart, sets the `pickup` shipping method, checks out via `checkoutAs`, and yields the order id.
- The single `it` runs these steps:
  1. A guest views the product, which is not "Sold out".
  2. The admin sees a full shelf with nothing held.
  3. The first order (2 units) is reserved.
  4. The admin pays it by cash. The counts are unchanged.
  5. A second order (1 unit) is placed, then canceled by the user. Reserved goes up and then back down.
  6. An over-large write-off is refused with a 409 and an error message, and nothing moves.
  7. A valid write-off of 3 units succeeds, leaving `[2, 2, 0]`.
  8. The ledger reasons read oldest to newest as Received, Reserved, Reserved, Released, Adjusted. The first order has 1 row linked to it and the second has 2.
  9. The paid order ships via `shipThroughTheApi`. The board shows `[0, 0, 0]` and the ledger gains a "Shipped" row, 6 in total, linked to the order.
  10. The logged-out guest's product page now shows "Sold out".

## Relationships
- Imports `checkoutAs` and `shipThroughTheApi` from `tests/support/e2e/steps.ts`. `placeOrder` uses `checkoutAs` for the customer checkout, and the shipping step uses `shipThroughTheApi`.

## Notes
- Selectors rely on `data-test` attributes such as `level-row`, `movement-reason`, `movement-row`, `adjust-*` and `product-stock`. The ledger rows link to orders by `a[href$="/orders/<id>"]`.
- Paying an order writes no ledger row. Units leave the shelf only at shipment.
- The product title includes `Date.now()` to keep it unique.
- The final guest check depends on the stock write clearing the cached product page. With no cache (the demo backend) it is trivially true. With Redis and a production-sized TTL it is the real test.
- The write-off is limited to `SHELF - FIRST_ORDER` units because the paid order's units are still on the shelf.
