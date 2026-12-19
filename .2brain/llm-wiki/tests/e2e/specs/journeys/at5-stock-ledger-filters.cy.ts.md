---
source: tests/e2e/specs/journeys/at5-stock-ledger-filters.cy.ts
source_sha256: f4226c313ca355d03b9f3a38de1590b2f72cd9831bbc157bc5fb1a62438c2d9d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:05:10.621594+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-stock-ledger-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5 · Stock ledger filters". It seeds a receipt and an adjustment for one product through the API, then checks in the UI that the inventory ledger's reason filter and product filter narrow the movements. It also checks that the board's "low stock only" switch narrows the levels board, and that clearing the filters brings every movement back. The file is tagged `// requires-module: account, inventory, products`.

## Key elements
- `movement(productId, verb, body)`: helper that POSTs to `/inventory/levels/{productId}/{verb}` as `admin`. `verb` is `receive` or `adjust`.
- `onlyReasons(reason)`: retrying assertion that at least one `[data-test=movement-reason]` chip is shown and every chip contains `reason`. It exists because the list is refetched on each pick, so an immediate read could still be the previous page.
- `describe('AT5 · Stock ledger filters')`: `beforeEach` visits `/en` and restores state. It holds one `it` that walks through these steps:
  1. Seeds a receive (`quantity: 7`) and an adjust (`delta: -2`) for `product.inStock`, logs in as admin, and opens `/en/inventory`. It records the total movement count.
  2. Picks "Received", then "Adjusted" in `movements-filter-reason`, asserting each time that only that reason is shown.
  3. Reopens the reason select, presses Home and Enter to choose the first option (all reasons), and asserts the row count equals the recorded total.
  4. Clears the product filter input, types the product title, picks the option, and asserts every `movement-row` contains either the title or the product id.
  5. Creates a low-stock product (`onHand: 2`), revisits the page and toggles `levels-low-only`. It asserts that `levels-total` changes and the low product's row is present. Unchecking restores the original total.

## Relationships
No graph neighbors. The file is self-contained apart from custom Cypress commands (for example `apiAs`, `restore`, `loginAs`, `pickOption` and `createProduct`) that it calls but does not define, and the `data-test` selectors of the inventory UI.

## Notes
- The "all reasons" step does not look for the option by text. Vuetify 4.3 opens the list scrolled to the chosen row and renders only nearby rows, so the test uses Home and Enter instead.
- The product filter must be cleared before typing, because it holds "All products" as its text until something else is chosen.
- A movement row may name its product by id instead of title if the ledger's catalogue page doesn't include it, so the assertion accepts either.
- The `levels-total` element reads "0" until the board loads, so the test first waits for a `level-row` to exist before capturing the baseline.
