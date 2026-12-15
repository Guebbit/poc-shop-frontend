---
source: src/modules/products/tests/products-list-view.spec.ts
source_sha256: a3fcdc4fe14744667435252d6bb72d8733fd53be0d2d0bce219629fbbb290d30
context_sha256: 1fbd8200fb730ec7ce5617aa75d1f86f804b36bef2c2ff29221cbfea90f73a22
generated_at: 2026-12-14T12:29:20.979645+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/products-list-view.spec.ts

## Purpose
Vitest spec for the `ProductsList.vue` page. It checks that the catalogue picks its presentation from what the viewer may do: staff get a table with row actions, and everyone else (guests included) gets a storefront grid with no back-office controls. It also checks that sorting happens on the server, so a header click or the select writes `filters.sort` and searches again. Only `searchProducts` (and `getCatalogFacets`) are mocked. The real store, toolkit search and page run together, so the tests assert on the outgoing request.

## Key elements
- **`vi.mock('@api')`**: keeps the real module but replaces `searchProducts` with a `vi.fn()`. `getCatalogFacets` resolves to empty `categories` and `tags`.
- **`router`**: a memory-history router with a `/:locale` parent. Its children come from `collectModuleRoutes(enabledModules)`.
- **`answerWith(...titles)`**: mocks every search to return one product per title. The response is built with `contractResponse(schemas.SearchProductsResponse, …)` and cast with `asStub`.
- **`answerWithActions(actions)`**: mocks every search to return a single product `p0`. Its server `actions` flags (`update`, `delete`, `restore`, `hardDelete`) default to false and are overridden by the argument.
- **`signInWith(tenant)`**: calls `signInForTest()`, sets a customer viewer on the session store, and sets the given tenant abilities with empty platform abilities.
- **`mountList(slots)`**: mounts `ProductsList` with the router, vuetify and i18n. It provides `SLOTS_KEY` with the given slots and awaits `flushPromises`.
- **`beforeEach`**: clears local and session storage, installs a fresh Pinia, clears mocks, loads the `en` locale, and navigates to `/en/products`.
- **`describe('… availability-watch slot')`**: uses a `WatchProbe` component contributed to `availability-watch`. It asserts the page passes `productIds` `['p0','p1']` and `staleTime` 30000.
- **`describe('… grid for shoppers, table for staff')`**:
  - A guest and a read-only shopper get `product-card` elements and no table, `row-edit` or `create-product`.
  - Staff, including an edit-only role, get the table.
  - An `it.each` table checks that row buttons (`row-edit`, `row-restore`, `row-delete`, `row-hard-delete`) follow the server's action flags, not the viewer's abilities.
  - Empty state (`products-empty`) and its Reset button, which clears the text filter and searches once.
  - Load failure (`products-load-failed`) and its Retry button.
  - A later failed search keeps the old cards.
  - Staff see "Products could not be loaded" in the table.
- The imported `SortSelect`, `emitOn` and `gate`, and the `useAnalyticsConsentStore` import, belong to parts of the suite beyond what is shown here.

## Relationships
- **`src/modules/products/views/ProductsList.vue`**: the component under test, mounted for real.
- **`src/modules/products/store.ts`**: `useProductsStore` is the real store. Tests read and write its filters and call `watchSearchProducts().search(true)`.
- **`src/modules/products/tests/product-fixtures.ts`**: `aProduct` builds the product items.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at import time.
- **`tests/support/unit/fake-session.ts`**: provides `signInForTest`.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `contractResponse`, which builds responses from the API schemas.
- **`tests/support/unit/async-answers.ts`** (`gate`) and **`tests/support/unit/mounted-vm.ts`** (`emitOn`): imported for use in parts of the suite not shown here.
- **`tests/support/stub.ts`**: `asStub` casts the mock responses.
- **`tests/e2e/specs/journeys/cu18-the-wishlist-from-both-doors.cy.ts`**: a graph neighbor, but no interaction is visible in this file.

## Notes
- The session persists its sign-in, so `beforeEach` clears storage. Without that, a staff case would leak into the next test.
- Row buttons depend on the server's `actions` flags as well as the viewer's abilities. A staff user whose row has every flag false sees no row buttons.
- A failed first search shows a load-failed panel. A failed later search keeps the existing cards and shows no panel (the test comment says the toast reports it).
