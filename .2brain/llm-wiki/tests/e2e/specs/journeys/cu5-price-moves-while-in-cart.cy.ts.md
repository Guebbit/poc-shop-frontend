---
source: tests/e2e/specs/journeys/cu5-price-moves-while-in-cart.cy.ts
source_sha256: 1ec6bd241ada2fa4ec6cb87968ba0a0978371c7738dc1017ce1326f643b558f0
context_sha256: 222352738f82baf32ab80c00ce6bcb8f7732aaa480ba1fd8d3812ec309952cbd
generated_at: 2026-12-14T14:01:01.556879+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu5-price-moves-while-in-cart.cy.ts

## Purpose
A Cypress end-to-end journey (CU5) checking that a product's price change is handled differently by the cart and by an order. The cart is live and shows the new price and total after a reload. The order freezes the price at checkout, and a later repricing doesn't change it. The customer never pays, so no card budget is spent. An `editor` account reprices the product through the API as background setup.

## Key elements
- **`ProductLike`**: a local interface with the `price` string, used to type the editor's PATCH calls.
- **`unitCents(text)`**: reads a cart line's `unit × quantity = total` text. It takes the part before `×` and converts it to cents with `cents`.
- **`beforeEach`**: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **The single `it` test**, which runs these steps in order:
  1. The customer (`loginAs('user')`) adds `product.rich` to the cart from the storefront. The test reads the product's price and asserts the cart line shows it.
  2. The editor PATCHes the price up by 1200 cents. After `cy.reload()`, the cart line and `cart-items-total` show the raised price.
  3. The customer picks `pickup` shipping, clicks checkout, and the order's unit price equals the raised price.
  4. The editor PATCHes the price down by 800 cents from the original. After a reload, the order page still shows the raised price. A `GET /orders/{id}` as `user` also confirms `items[0].product.price` equals the raised price.

## Relationships
- **`tests/support/e2e/steps.ts`**: supplies `addToCartFromStorefront`, `cents`, `centsOf` and `idFromLocation`, all imported here.
- **`scripts/e2e/cents.ts`**: a graph neighbor, but this file doesn't import it directly. The cents helpers it uses come through `steps.ts`.

## Notes
- The header comment `// requires-module: account, cart, inventory, orders, products` declares the modules the journey needs.
- The test also calls custom Cypress commands (`cy.step`, `cy.loginAs`, `cy.subjectId`, `cy.subjectProduct`, `cy.apiAs`, `cy.goToCart`, `cy.restore`). They are not imported in this file, and their definitions aren't visible here.
- Prices are compared as integer cents. API payloads send prices as `(cents / 100).toFixed(2)` strings.
- `pickup` shipping is chosen because it needs no address. Selecting it alone enables the checkout button.
- The editor login is used here for the first time in the journey suite, according to the file's docs.
