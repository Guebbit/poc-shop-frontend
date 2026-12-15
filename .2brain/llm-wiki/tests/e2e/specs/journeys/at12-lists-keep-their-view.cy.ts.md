---
source: tests/e2e/specs/journeys/at12-lists-keep-their-view.cy.ts
source_sha256: 5b42a83893920b92f566dd808b85487c1ed036979d8cdda1cef14d62e579a601
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:49:47.812835+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at12-lists-keep-their-view.cy.ts

## Purpose
Cypress end-to-end journey "AT12 · Staff lists keep their view". It checks that the URL of a staff list stores its filters and paging. A reload or a copied link restores the same rows, and a page past the end shows no rows and a way back to page 1 instead of crashing. The file notes that a filter replaces the history entry on purpose, so Back leaves the list. The filters themselves are covered by AT5. The file requires the modules account, inventory, orders, products, users and webhooks.

## Key elements
- `ListCase` (interface): describes one list with a `name`, a `path`, a `narrow()` function that filters the list through the page's controls, and `pagerPastEnd`. `pagerPastEnd` says whether a pager appears on a page past the end.
- `rowsSettleOn(expected)`: retries until the `[data-test=row-view]` links' trailing href ids deep-equal `expected`. This avoids reading the previous view's rows.
- `onlyAdjusted()`: retries until the ledger shows at least one `[data-test=movement-reason]` chip and every chip contains "Adjusted".
- `CASES`: the lists under test.
  - orders (filter Paid)
  - users (filter Inactive)
  - products (filter Inactive)
  - webhook subscriptions (filter Paused)
  - Webhook subscriptions is the only case with `pagerPastEnd: false`.
- First `describe` (once per case):
  - Narrow the list, submit the search, and check the URL has a query string and the rows changed.
  - Reload, then open the saved href fresh, and check the same rows come back.
  - Reset and check the full list returns.
  - Visit `?page=999` and check there are no rows. Pager cases show a `.v-pagination` button "1". The webhook case uses `resetSearch()` and expects rows to return.
- Second `describe` (stock board and ledger, which live-filter and prefix their query keys):
  - Board: the "low stock only" switch survives a reload and a copied link. The query contains `levels-lowOnly`, and the `levels-total` text matches.
  - Ledger: it first POSTs an inventory adjustment as admin. The "Adjusted" reason filter (`movements-reason`) survives a reload and a copied link.
  - Past-the-end paging with `levels-page=999` and `movements-page=999` shows no rows and a page-1 button.

## Relationships
- Imports `listedIds`, `resetSearch` and `submitSearch` from `tests/support/e2e/steps.ts`. They read the listed row ids and drive the search submit and reset controls.

## Notes
- Every test starts with `cy.visit('/en')`, `cy.restore()` and `cy.loginAs('admin')`.
- The file also calls other custom Cypress commands (`cy.pickOption`, `cy.trackNetwork`, `cy.settleNetwork`, `cy.step`, `cy.subjectId`, `cy.apiAs`). It does not define them.
- Each assertion on rows or text goes through a retrying `should`, because lists respond after the address changes.
- The ledger test depends on the seeded subject `product.inStock` and adds an adjustment (delta -1, note "AT12 view") so that "Adjusted" rows exist.
- The board and ledger use prefixed query keys (`levels-`, `movements-`), so their paging and filter params differ from the other lists.
