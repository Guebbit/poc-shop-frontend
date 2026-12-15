---
source: src/modules/inventory/tests/movement-ledger.spec.ts
source_sha256: 84252fab7aff16b7d18e0621da2d97b0bea10eb499731764ec218c3b0cbce3d0
context_sha256: 34faaeb77e50e5a9c69fc7ccd87b804d9e4ee827f011d786233a5f14955d82de
generated_at: 2026-12-14T11:19:34.396217+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/movement-ledger.spec.ts

## Purpose
Vitest component spec for `MovementLedger.vue`. It checks how the ledger names products by title, fetching missing titles in one batched `POST /products/search` instead of showing raw ids. It also checks preorder movement display, URL-driven filters and paging, the sweep button, and the failed-load retry flow.

## Key elements
- **`vi.mock('@api')`**: keeps the real module but replaces `searchProducts` with a mock. The `beforeEach` default returns `Title of <id>` for each requested id and omits the id `'gone'`.
- **`movement(id, productId)`**: builds a `StockMovement` stub (`receipt`, `onHandDelta: 1`) via `asStub`.
- **`batchedIdCalls()`**: returns the `id` lists from `searchProducts` calls that asked for specific ids. This filters out the filter picker's own free-text search, which also runs on mount.
- **`memoryRouter()`**: a vue-router instance on an in-memory history. It holds only the URL, because the ledger keeps its filters and page in the query string.
- **`mountLedger(rows, router?)`**: spies `inventory.fetchMovements` so it sets `inventory.movements` to `rows`, then mounts the component with the vuetify, i18n and router plugins.
- **Test groups**:
  - *preorder movements*: an `allocate` row shows the signed backordered delta (`-2`) and the reason text "Allocated".
  - *product titles*:
    - Missing titles are fetched in ONE batched call (`[['p1','p2']]`).
    - Only ids not already in the products dictionary are requested (the dictionary is seeded with `seedProducts`).
    - No batched call is made when every title is known.
    - The id stays on screen for a product the search doesn't return.
    - The id stays on screen when the title read rejects.
  - *URL state*: a deep link with `movements-productId` and `movements-page` query keys makes `fetchMovements` get `page: 2, productId: 'p9'`.
  - *sweep*: a double click before the first answer causes one `confirm` and one `sweep`. The test signs in as admin with the `sweep StockLevel` ability.
  - *failed load*: `movements-load-failed` appears when the read rejects. Clicking `movements-load-retry` reads again (2 calls total), clears the error and renders one row.

## Relationships
- Mounts `src/modules/inventory/components/MovementLedger.vue` and spies on `useInventoryStore` from `src/modules/inventory/store.ts` (`fetchMovements`, `sweep`, `movements`).
- Uses `tests/support/unit/wire-modules.ts` (`wireModulesIntoCore()`, called at module load), `tests/support/unit/fake-session.ts` (`signInForTest`) and `tests/support/stub.ts` (`asStub`).
- Also uses the session store, the dialog store (`confirm` is spied), the `seedProducts` and `NO_PRODUCT_ACTIONS` helpers from the products module tests, `i18n`/`loadLocale('en')`, and `vuetify`.
- The e2e journey `tests/e2e/specs/journeys/cu18-the-wishlist-from-both-doors.cy.ts` is a graph neighbor, but this file shows no direct interaction with it.

## Notes
- The batching test expects `['p1','p2']` for three movements (p1, p2, p1), so ids are deduplicated.
- Tests return promise chains (`flushPromises().then(...)`) rather than using `async`, except the sweep test.
- `beforeEach` creates a fresh Pinia and resets the `searchProducts` mock. It returns `loadLocale('en')`, so each test waits for the locale to load.
- The URL-state test calls `vi.spyOn(...fetchMovements)` before `mountLedger`. `mountLedger` then re-spies the same method with its own implementation.
