---
source: tests/e2e/specs/journeys/at5-products-filters.cy.ts
source_sha256: a547859e788e6037bf60b0fda65fd39410d8a45e4e3905364fcb7ce540f9d951
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:51:33.622806+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-products-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5 · Products list filters" for staff. It checks that the Active, Deleted, id and price-range filters each narrow the products list to matching rows, and that "reset" restores the full list. The seeded inactive and soft-deleted products serve as witnesses. Each must appear under its own filter and vanish under the opposite one.

## Key elements
- **Header `// requires-module: account, products`**: declares the modules this spec depends on.
- **`beforeEach`**: visits `/en`, runs `cy.restore()`, logs in with `cy.loginAs('admin')`, and starts `cy.trackNetwork()`. It then visits `/en/products` and calls `cy.settleNetwork()`.
- **Single `it` test**: resolves the seeded subject ids `product.inactive`, `product.softDeleted` and `product.rich` with `cy.subjectId`. It captures the full list with `listedIds()` as the baseline `all`, then runs these steps with `cy.step`:
  1. **Inactive only**: picks "Inactive" in `[data-test=filter-active]`. The inactive id must be listed and the rich id must not. It then picks "Active", which must exclude the inactive id. After `resetSearch()` the list must deep-equal `all`.
  2. **Deleted only**: picks "Deleted only" in `[data-test=filter-deleted]`. The soft-deleted id must be listed and the rich id must not. It then picks "Not deleted", which must exclude the deleted id and leave no `[data-test=row-deleted]` element.
  3. **Id**: types the rich id into `[data-test=filter-id] input`. The list must deep-equal `[richId]`.
  4. **Price range**: loads `product.rich` and `product.inStock` with `cy.subjectProduct`. It first asserts their prices differ, then types the rich price into both the min-price and max-price inputs. The rich product must remain and the in-stock product must drop out. After reset the list must deep-equal `all`.

## Relationships
Imports `listedIds`, `resetSearch` and `submitSearch` from `tests/support/e2e/steps.ts`. These helpers read the ids of the currently listed rows, submit the filter form, and reset the search. The spec uses them for all list assertions and filter actions. This is the only file it imports from.

## Notes
- The whole journey is one long test with deeply nested `cy.subjectId` callbacks, so a failure aborts the later filter steps.
- The `cy.*` commands used (such as `cy.restore`, `cy.loginAs`, `cy.subjectId`, `cy.pickOption`, `cy.step`) are not defined or imported in this file.
- The price-range step relies on the seeded `product.rich` and `product.inStock` having different prices. An `expect` guards this.
- Filter selectors use `data-test` attributes.
- `resetSearch()` is called between steps, so each filter starts from the unfiltered list.
