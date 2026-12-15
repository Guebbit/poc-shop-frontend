---
source: tests/e2e/specs/journeys/bo1-the-buyer-backorders.cy.ts
source_sha256: 72ea12aee47e91910b9b0970c44913b02eb3b067494504e58e05ac1be6788c1b
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:53:11.955571+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/bo1-the-buyer-backorders.cy.ts

## Purpose
A Cypress end-to-end journey spec ("BO1 · The buyer backorders"). It checks that a released product with an empty shelf, backorder enabled and room under its limit can be bought like any other product. The cart and the placed order show what is owed and by when, and arriving stock releases the owed part so it ships. The header notes the spec was written against the live pages and has not yet been run in a browser, so its selectors may need adjusting. It declares `requires-module: account, cart, delivery, inventory, orders, products`.

## Key elements
- `unique()`: returns a per-run suffix (timestamp plus random number) so product names don't collide between specs on one backend.
- `OrderLike`: the slice of an order the story reads (`id` and `items` with `quantity`, `backorderedQuantity`, `promiseDated`).
- `DeliveryLike`: the slice of the fulfillment view the story reads (`items` with `status` and `holdReason`).
- `describe('BO1 · The buyer backorders')`: its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single `it` walks through these steps:
  1. As editor, create a product through the form, then PATCH it with `allowBackorder: true` and `restockDate` set 20 days out.
  2. As admin, set `backorderLimit: 5` and receive 1 unit of stock.
  3. As user, add 2 units to the cart and check that `[data-test=cart-line-availability]` contains "Backorder".
  4. Set the shipping method to `pickup` and check out. Assert `backorderedQuantity === 1` and `promiseDated === true`. Check that the order page's `[data-test=order-item-owed]` contains "backorder".
  5. As admin, pay the order in cash. Poll the fulfillment orders until there are 2 items, and assert exactly one has `holdReason === 'awaiting_stock'`.
  6. As admin, receive 1 more unit. Poll until no item is `on_hold`, then ship with tracking `BO1-TRACK`.

## Relationships
Imports five helpers from `tests/support/e2e/steps.ts`:
- `createProductThroughTheForm`: creates the product.
- `releaseDateIn`: produces the restock date.
- `checkoutAs`: places the order as a given user and yields the order.
- `eventually`: polls an API call until a predicate holds.
- `shipThroughTheApi`: ships the order.

## Notes
- The spec also calls Cypress custom commands (`cy.step`, `cy.loginAs`, `cy.apiAs`, `cy.switchUser`, `cy.restore`). They are not defined or imported in this file.
- State is set up mostly through API calls made as different roles (`editor`, `admin`, `user`). The UI is used only for product creation, the cart page and the order page.
- Polling with `eventually` is needed because the fulfillment split and the release of the hold happen asynchronously after payment and restock.
- The test is the only `it` in the file, so a failure at any step fails the whole journey.
