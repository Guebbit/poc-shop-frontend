---
source: src/modules/inventory/tests/preorder-products-table.spec.ts
source_sha256: dd7bba77fc4d04c7fdecf1b67ed669dbf93d4d4f5164227335eafff7e0bfc383
context_sha256: 01f5c68320709c2e89b820af4ecf8860279fae091ba13e31a449c30a2c90a115
generated_at: 2026-12-14T11:19:59.975811+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/preorder-products-table.spec.ts

## Purpose
Vitest component spec for `PreorderProductsTable.vue`, the first tab of the preorders board. It stubs the two reads at the HTTP transport and checks the joined result on screen: the allowance numbers, the non-zero state counts, the "show orders" hand-off, and a release-date link shown only to users who can update products.

## Key elements
- **`answers`**: module-level object keyed by URL (`/inventory/preorders`, `/delivery/fulfillment-orders/summary`). Each case sets it to control what the reads return.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It returns `parseOrvalFixture('GET', url, answers[url])`, so the stubbed payloads are validated against the API schema.
- **`router`**: a memory-history router that mounts the real module route tree (`collectModuleRoutes(enabledModules)`) under `/:locale`, so the product edit link resolves.
- **`mountTable(levels, summaries, abilities = [])`**: signs in a test viewer (admin) and sets tenant abilities. It fills `answers` with paginated payloads, mounts the component with router, vuetify and i18n, then waits for `flushPromises`.
- **`beforeEach`**: creates a fresh Pinia, navigates to `/en/sales/preorders` and loads the `en` locale.
- **Test cases:**
  - The row shows the title, outstanding count (`4`), the split (`1 unpaid, 3 paid`) and the limit (`10`).
  - Only non-zero states render as `[data-count]` chips (`waiting`, `allocated`, `late`), and zero states are omitted.
  - A product with a summary but no allowance row is still listed, with no `preorder-outstanding` element.
  - The empty state text is "Nothing has been sold as a preorder yet."
  - Clicking `preorder-show-orders` emits `showOrders` with `['p1', 'Desk']`.
  - `preorder-move-date` links to `/en/products/p1/edit` only when the viewer has `['update', 'Product']`.

## Relationships
- Mounts `src/modules/inventory/components/PreorderProductsTable.vue`, the component under test.
- `aPreorderLevel` comes from `src/modules/inventory/tests/inventory-fixtures.ts`. `aPreorderSummary` is imported from the delivery module's test fixtures, which is not among this file's graph neighbors.
- `wireModulesIntoCore()` (`tests/support/unit/wire-modules.ts`) runs at import time.
- `signInForTest()` (`tests/support/unit/fake-session.ts`) is used together with `useSessionStore` to set up the viewer.
- `parseOrvalFixture` (`tests/support/unit/orval-fixture-schema.ts`) validates the stubbed transport responses.
- It uses the app's real `i18n`, `vuetify`, module registry and `enabledModules`.

## Notes
- The transport is the mocking seam. The spec deliberately avoids reaching into the inventory or delivery stores. The counts come through `delivery`'s barrel.
- The last test calls `setActivePinia(createPinia())` between two mounts, so the writer and reader cases get separate session state.
- Assertions depend on English text, so the locale must be loaded in `beforeEach`.
