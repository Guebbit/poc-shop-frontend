---
source: src/modules/products/tests/e2e/resilience.cy.ts
source_sha256: 0d93a39b8c6d5d06f4fc18f02f2d86c5a7e1614a2e6a11ccbd444661ec9122e2
context_sha256: 0a746c784decba92e58a56289db94475a8ead08730785c8493ab05c42e2906fa
generated_at: 2026-12-14T12:23:53.733057+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/resilience.cy.ts

## Purpose
The catalogue's share of the shell's resilience sweep, kept in the products module instead of a central resilience spec. It covers route health for a shop-only page and the dataset-dependent checks that need a catalogue behind them: an empty search, pagination agreeing with the rendered rows, and the sparse `barebones` record. It deliberately asserts no exact titles or counts. Its aim is to catch broken images, logged TypeErrors and viewport overflow that value-based specs would miss.

## Key elements
- `DEFAULT_PAGE_SIZE` (10): mirrors the default in `ProductsList.vue`'s `pageSizeOptions`. The pagination test uses it.
- **"the catalogue renders whatever the dataset holds"**
  - Public list test: calls `assertRouteIsHealthy('/en/products', '#products-list-page')` and expects at least one `product-card`.
  - Admin detail-page test:
    - Logs in as admin and opens `/en/products?deleted=include`, which shows inactive and soft-deleted rows.
    - Collects every `[data-test=row-view]` href up front, then visits each directly.
    - On each page it expects `#product-target`, runs `assertFitsTheScreen`, then switches to `phone-small` and runs a layout check (`overflow` and `clipped` checks, `narrow: true`). It then restores the `desktop` viewport.
    - This is the loop that reaches the sparse `barebones` product, which has no description, categories or tags.
- **"lists tolerate being empty"**: as a guest, searches `/en/products` for a nonsense string via `[data-test=filter-text]` and the form submit. It expects `[data-test=products-empty]`, no `product-card`, and a page that still fits the screen.
- **"pagination agrees with the rows actually rendered"**: as admin, counts `list-row` elements. If there are at least `DEFAULT_PAGE_SIZE`, `.v-pagination` must exist. Otherwise it must not.

## Relationships
- `tests/support/e2e/resilience.ts`: supplies `assertRouteIsHealthy` and `assertFitsTheScreen`.
- `tests/support/e2e/apply-viewport.ts`: supplies `applyViewport`, used to switch between `phone-small` and `desktop` in the detail-page loop.

## Notes
- Every `describe` runs `cy.visit('/en')` and then `cy.restore()` before each test.
- The empty state is reached by searching, because the seeded demo dataset never has an empty collection.
- The pagination check compares two things on screen rather than a fixed count, so it stays valid as the catalogue grows. The in-file comment says it depends on `pageTotal` being server-reported (`totalItems` from vue-toolkit's `useStructureCrudApi`). A local-only count would always take the "not exist" branch.
- Guests see the card grid and admins see the table (`list-row`), which is why the empty-search test looks for cards and the pagination test uses rows.
