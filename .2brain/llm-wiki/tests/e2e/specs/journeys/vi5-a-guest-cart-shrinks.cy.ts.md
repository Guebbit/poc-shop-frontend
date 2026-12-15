---
source: tests/e2e/specs/journeys/vi5-a-guest-cart-shrinks.cy.ts
source_sha256: 4b2564ba7a1c185fe380914cf64e17ad6fb99e1fe449cc24ff2902ac0a9bc7a6
context_sha256: 222352738f82baf32ab80c00ce6bcb8f7732aaa480ba1fd8d3812ec309952cbd
generated_at: 2026-12-14T14:22:01.021639+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/vi5-a-guest-cart-shrinks.cy.ts

## Purpose
Cypress end-to-end journey "VI5 · A guest cart shrinks". A guest with no account fills a cart, then the shop changes underneath them (a product is repriced, deleted, or made not purchasable). The test verifies that the browser stores only the guest's choices (products and quantities), while prices and line states are read live from the API after each reload. It requires the `cart` and `products` modules (`// requires-module: cart, products`).

## Key elements
- `BAR_COUNT`: selector for the nav badge bubble, the one place the unit count is shown.
- `priceOf(text)`: parses a cart line's `unit × quantity = total` text into `{ unit, total }` in cents, using `cents`.
- `guestAdds(name)`: visits `/en/products`, opens the named seeded product through `searchAndOpenProduct`, and clicks `add-to-cart` once.
- The single `it` scenario, which uses the seeded subjects `product.inStock`, `product.barebones` and `product.rich`, runs these steps:
  1. The guest adds all three products. The badge shows 3, there are 3 cart lines, each line's unit price matches the API price, and the total matches the sum.
  2. The editor raises one product's price by 1.00 through the API. After a reload, that line and the total show the new price.
  3. One line is increased then decreased, after which its decrease button is disabled. Another line is removed. The cart and badge show 2 lines, and still do after a reload.
  4. The editor deletes a product. After a reload, that line shows `guest-cart-line-removed` ("No longer available").
  5. The editor sets another product `purchasable: false`. After a reload, `guest-cart-line-unavailable` shows "Not available right now".
  6. Clearing the cart asks for confirmation via `app-dialog-confirm`. The cart lines then disappear and `localStorage[GUEST_CART_KEY]` is `null`.

## Relationships
- `tests/support/e2e/steps.ts`: provides `GUEST_CART_KEY`, `cents` and `searchAndOpenProduct`, all imported here.
- `scripts/e2e/cents.ts`: not imported directly. It is a graph neighbor, and this file reaches money parsing through the `cents` it imports from `steps.ts`.

## Notes
- The file also relies on custom Cypress commands (`cy.restore`, `cy.subjectProduct`, `cy.step`, `cy.apiAs`, `cy.goToCart`) that are not defined here.
- The editor changes shop state through `cy.apiAs('editor', ...)` (PATCH or DELETE on `/products/:id`), not through the UI.
- Prices are compared as integer cents (`Math.round(Number(price) * 100)`), which avoids floating-point mismatches.
- `beforeEach` visits `/en` and then calls `cy.restore()`.
- The `cy.subjectProduct` calls are nested to share all three product records across the single long test.
