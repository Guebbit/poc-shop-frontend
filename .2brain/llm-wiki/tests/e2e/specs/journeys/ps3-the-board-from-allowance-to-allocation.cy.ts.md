---
source: tests/e2e/specs/journeys/ps3-the-board-from-allowance-to-allocation.cy.ts
source_sha256: 0f5568950a0d961cfa24987b58bf2c43faa6873be9e83e0173720ea7129e7a62
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:20:01.016237+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ps3-the-board-from-allowance-to-allocation.cy.ts

## Purpose
A Cypress end-to-end journey ("PS3") covering the preorder board from setting a backorder allowance to stock allocation. The warehouse sets how many units of a preorder product the shop will accept. A customer preorders twice and pays. The admin sees both orders as outstanding on the board. When stock is received, both orders are allocated, the outstanding count drops to zero, and one order can be shipped. The file header declares `requires-module: account, cart, delivery, inventory, orders, payments, products`.

## Key elements
- `LevelLike`: local interface for the slice of a stock level the test reads (`productId`, `backorderLimit`).
- `limitOf(productId)`: calls `GET /inventory/levels?pageSize=100` as `admin` via `cy.apiAs` and returns that product's `backorderLimit`. It is used to confirm that Cancel writes nothing and that Save does.
- The `describe` block's `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single `it`, which creates a uniquely titled product with `preorderOnSale({ releaseInDays: 30, limit: 1, title })` and runs these steps:
  1. As `warehouse`, open the allowance dialog on `/en/inventory` and Cancel. The limit stays 1.
  2. Type `-1`. The field holds `0` after blur. Cancel again, and the limit is still 1.
  3. Enter `2` and submit. The limit becomes 2.
  4. Place two paid preorders with `paidPreorderBy(productId)`, aliased `@first` and `@second`.
  5. As `admin`, on `/en/sales/preorders`, check that outstanding is `2`. Expand the orders and check there are two order links, each with a state containing "waiting for stock".
  6. On the first order's page, check that `fulfillment-order-awaiting-stock` exists and `open-ship` does not. On its edit page, check that the override-status options include no shipped or delivered entries.
  7. The warehouse receives 2 units through `POST /inventory/levels/{productId}/receive`. The board's outstanding count is `0`. The movement log for the product shows one "Received" and two "Allocated" entries. The first order now shows `open-ship` and no awaiting-stock marker.
  8. `shipThroughTheApi(orderId)` ships the first order, and the newest movement reason is "Shipped".

## Relationships
Imports three helpers from `tests/support/e2e/steps.ts`:
- `preorderOnSale` creates the preorder product and yields its id.
- `paidPreorderBy` places a paid preorder for that product.
- `shipThroughTheApi` ships an order.

## Notes
- The product title includes `Date.now()`, so rows and movements can be found by title.
- The test relies on `[data-test=...]` selectors throughout.
- The test is one long sequential story. Later steps depend on state built up by earlier ones.
- The movement-reason assertion reverses the list with `toReversed()` to read it oldest-first. The final "Shipped" check reads the `.first()` reason without reversing.
- Custom Cypress commands such as `cy.apiAs`, `cy.loginAs`, `cy.switchUser`, `cy.restore` and `cy.step` are used but not defined in this file.
