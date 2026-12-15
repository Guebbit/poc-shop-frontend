---
source: tests/e2e/specs/journeys/cu17-the-cart-does-the-maths.cy.ts
source_sha256: 674999fbcb1043a4b3f8afe5ffc19d387bd7ddabd1735817a3f0581fbdaa9491
context_sha256: 2d38ced510be099d94bb38d5aab81f2b6bcd6d6f867806435868e7ed63cef882
generated_at: 2026-12-14T13:55:42.666371+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu17-the-cart-does-the-maths.cy.ts

## Purpose
Cypress end-to-end journey "CU17 · The cart does the maths". A logged-in customer adds products from a grid card and a detail page, changes quantities, removes a line, hits the per-line cap, clears the cart, and follows the empty state back to the catalogue. The test checks that every number agrees: the bar's count and money, each line's unit × quantity = total, and items + shipping = cart total. Rapid quantity clicks must produce exactly one API request carrying the final number. Money is compared in cents, and nothing is paid. The file declares `requires-module: cart, delivery, inventory, products`.

## Key elements
- `BAR_MONEY`, `BAR_BADGE`, `BAR_COUNT`: selectors for the nav bar's money, badge wrapper (present only while there is a count) and the badge bubble (`.v-badge__badge`, the only place the unit count is written).
- `readLine(text)`: parses a line's `unit × quantity = total` text into `{ unit, quantity, total }`, with money in cents via `cents`.
- A single `describe`/`it` with `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again. The `it` walks these steps with `cy.step`:
  1. Add the `product.barebones` product from its grid card. This waits for `POST /cart/items`, then checks the bar count is 1 and the money matches.
  2. Add the `product.rich` product from its detail page. This uses `searchAndOpenProduct` and `addOpenProductToCart`.
  3. Click increase three times and decrease once. It asserts a single `PATCH /cart/items/:id` with `quantity` 3 (checked via `@setQuantity.all` length 1) and a bar count of 4.
  4. Check the line price: unit × quantity = total.
  5. Choose express shipping, then check items total, shipping > 0, and total = items + shipping.
  6. Remove the bottle and check the bar count (3) and money.
  7. Cap of 10 per line: the increase button is disabled, the server answers 422 for 11 (via `loginDevice` and `refusedWith`), the cart stays at 10, and the product page shows the "maximum quantity" error.
  8. Clear the cart through the confirm dialog. The badge disappears, and "Browse products" leads back to `/products`.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDevice('user')`, used to get a device for the direct API refusal check.
- `tests/support/e2e/steps.ts`: provides `cents`, `shouldShowCents`, `searchAndOpenProduct`, `addOpenProductToCart` and `refusedWith`.
- `scripts/e2e/cents.ts`: not imported directly. It is a neighbor in the graph, and the spec uses `cents` through `steps.ts`.

## Notes
- The quick-click check relies on the cart's debounce. The test waits for the one `PATCH`, then asserts that no further requests followed.
- Express shipping is chosen because it is a flat price and needs an address, which the seeded customer has.
- Prices come from the fixtures (`Number(price) * 100`, rounded) rather than being hard-coded.
- The cap value `10` is set inside the test. It is not read from configuration.
- The test also uses custom Cypress commands defined elsewhere (`cy.restore`, `cy.loginAs`, `cy.subjectProduct`, `cy.navigateTo`, `cy.goToCart`, `cy.apiAs`, `cy.step`).
