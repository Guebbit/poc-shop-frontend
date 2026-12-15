---
source: tests/e2e/specs/journeys/at5-stock-ledger-filters.cy.ts
generated_at: 2026-12-14T13:51:49.573517+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-stock-ledger-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5 · Stock ledger filters". It seeds a receipt and an adjustment for one product through the API. In the inventory UI, it then checks that the ledger's reason filter and product filter narrow the movements, and that the board's "low stock only" switch narrows the levels board. The file header declares `requires-module: account, inventory, products`.

## Key elements
- `movement(productId, verb, body)`: helper that POSTs to `/inventory/levels/{productId}/{verb}` as `admin` via `cy.apiAs`. `verb` is `receive` or `adjust`.
- `onlyReasons(reason)`: helper that retries until at least one `[data-test=movement-reason]` chip is present and every chip contains `reason`. It guards against reading the previous page, because the list is refetched on each pick.
- `describe('AT5 · Stock ledger filters')`: contains one test. Its `beforeEach` visits `/en` and calls `cy.restore()`.
- The test runs these steps:
  1. Writes a receipt (`quantity: 7`) and an adjustment (`delta: -2`) for `product.inStock`. It logs in as admin and opens `/en/inventory`. It records the total number of reason chips.
  2. **Reason filter:** picks "Received", then "Adjusted", and asserts each time that only that reason is shown.
  3. **All reasons:** reopens the reason select, presses Home then Enter to choose the first option, and asserts the chip count equals the recorded total.
  4. **Product filter:** clears the autocomplete input, types the product title, and picks the matching option. Every `[data-test=movement-row]` must contain the product's title or its id.
  5. **Low stock only:** creates a product with `onHand: 2` and revisits `/en/inventory`. It waits for a `level-row`, then reads `levels-total`. Ticking `levels-low-only` must change that total and show the new product's row. Unticking must restore the original total.

## Relationships
No graph neighbors. The file is self-contained in the dependency graph. It relies on Cypress custom commands (such as `cy.apiAs`, `cy.restore`, `cy.loginAs` and `cy.createProduct`) that are defined elsewhere and not visible here. It also relies on the `data-test` hooks in the inventory UI.

## Notes
- The "all reasons" step does not look for an option by its text. It uses keyboard navigation (`{home}`, `{enter}`) because, per the in-file comment, Vuetify 4.3 opens the list scrolled to the selected row and renders only the rows near it.
- The product filter input is cleared before typing because it holds "All products" as text until another choice is made.
- The product column may show the product's title or its id, depending on whether the loaded catalogue page contains the product. The assertion accepts either.
- `levels-total` reads "0" until the board has loaded, so the test waits for a `level-row` before reading it.
- The low-stock product title includes `Date.now()`, so it is unique on each run.
