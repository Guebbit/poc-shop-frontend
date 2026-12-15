---
source: tests/e2e/specs/journeys/op8-day-in-the-stock-room.cy.ts
source_sha256: c54ff745f902061cc56fc9aa91c3ebb855f73e2a00a899686f90bb915311dfe7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:19:09.049459+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op8-day-in-the-stock-room.cy.ts

## Purpose
Cypress end-to-end journey "OP8 · A day in the stock room". As the `warehouse` user, it records a delivery, writes off damaged units, uses the low-stock filter on the inventory board, and checks that the movement ledger shows each movement with its note. It requires the modules `account`, `inventory`, `orders` and `products` (see the `// requires-module` header).

## Key elements
- `STARTING_UNITS` (3), `DELIVERED` (10), `DAMAGED` (2): the story's quantities. The starting count is deliberately under the low-stock threshold (`NODE_LOW_STOCK_THRESHOLD`, 5), so the low-stock filter finds exactly one row.
- `ProductLike`: the minimal `{ id, available }` shape read from the inventory levels API.
- `pickProduct(field, title)`: clears the stock-form autocomplete identified by `data-test`, types the product title, and clicks the matching option in the `[role=listbox]`.
- `describe('OP8 …')` with a `beforeEach` that runs `cy.visit('/en')`, `cy.restore()`, then `cy.visit('/en')` again.
- The single `it` creates a uniquely titled product (`E2E OP8 <timestamp>`) with `cy.createProduct({ title, onHand: 3 })`, then runs these steps:
  1. Logs in as `warehouse`, opens `/en/inventory`, ticks "low only", and expects the product's row.
  2. Submits a receipt of 10 with the note "OP8 supplier delivery". It then polls `GET /inventory/levels/:id` via `cy.apiAs('admin', …)` until `available` is 13.
  3. Submits an adjustment of -2 with the note "OP8 dropped pallet". The poll then expects `available` to be 11.
  4. Reloads, ticks "low only", and expects the product's row to be gone.
  5. Filters the ledger by product and expects 3 `movement-reason` entries (opening stock, receipt, adjustment). It then filters by the "adjust" reason, expects 1 entry, and expects the page to contain the adjustment note.
  6. Revisits the board and clicks the first `level-history` control, expecting at least one movement entry.

## Relationships
No dependency-graph neighbors; the file imports nothing and has no tracked interactions with other files.

## Notes
- The count is verified as staff see it, through the admin API and the inventory board. A guest's product page is cached for an hour and does not follow the change. The header comment says OP21 owns that side, even though the `it` title mentions "the product page follows".
- `pickProduct` filters with `input:not([type=hidden])` because Vuetify 4.3 renders a hidden `<input>` for each selected value ahead of the search box. It clears the field first because the ledger filter holds "All products" as its text until something else is chosen.
- The low-only checkbox is toggled with `{ force: true }`.
- When no row is low, the board drops its table. The "no longer low stock" assertion therefore targets the `level-row` rather than the table.
- The opening stock counts as a movement, which is why the unfiltered product ledger shows 3 entries rather than 2.
