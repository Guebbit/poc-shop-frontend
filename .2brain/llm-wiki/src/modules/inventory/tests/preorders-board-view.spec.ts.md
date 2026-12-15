---
source: src/modules/inventory/tests/preorders-board-view.spec.ts
source_sha256: 8192a1fc4fb1d9ffd6b105be148a282bdec784a98b85f194f11b2e7c32c96186
context_sha256: 986264b1996a9ad8145104a7ee4bd1072c53dcfedb2ceca5ddd2f829d19baefb
generated_at: 2026-12-14T11:20:23.366032+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/preorders-board-view.spec.ts

## Purpose
Vitest spec for the staff preorder board page (`PreordersBoard.vue`). It covers which tabs a viewer sees based on abilities, how the selected tab and product filter are read from and written to the URL, and the hand-off from the products tab to the orders tab. The two tab bodies are stubbed, so only the page's own logic is tested.

## Key elements
- `router`: a memory-history router built from the real module route tree, nested under `/:locale` via `collectModuleRoutes(enabledModules)`.
- `STUBS`: replaces `PreorderProductsTable` with a marker (`data-test=products-body`). It replaces `PreorderFulfillmentTable` with a marker (`data-test=orders-body`) that exposes its `productId` and `productLabel` props as `data-product` and `data-label`.
- `mountAt(url, abilities)`: signs in a fake session and sets the viewer to an admin. It sets tenant abilities, pushes the URL to the router and mounts `PreordersBoard` with router, vuetify, i18n and the stubs. It then flushes promises and returns the wrapper.
- `BOTH`: the ability set `read Order` + `read StockLevel`.
- `describe('PreordersBoard tabs')`:
  - A viewer who can read stock gets two tabs and opens on the products tab.
  - A viewer with only `read Order` sees only the orders tab and its body.
  - `?tab=orders` lands on the orders tab. Clicking the products tab leaves `query.tab` undefined.
- `describe('PreordersBoard product filter')`:
  - `productId` is taken from the URL and passed to the orders body.
  - A `showOrders` event (`'p1'`, `'Desk'`) from the products table switches to the orders tab. It passes the product and label down and writes `tab=orders&productId=p1` to the URL.
  - A `clearProduct` event from the orders table clears the product prop and removes `productId` from the query.

## Relationships
- Tests `src/modules/inventory/views/PreordersBoard.vue`, mounting it directly.
- `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` runs at import time, before the route tree is built.
- `emitOn` from `tests/support/unit/mounted-vm.ts` fires the stubbed child components' events (`showOrders`, `clearProduct`).
- `signInForTest` from `tests/support/unit/fake-session.ts` authenticates the session store before abilities are set.
- It also uses the real `useSessionStore`, `i18n`/`loadLocale('en')`, `vuetify` and the module registry.

## Notes
- `beforeEach` creates a fresh Pinia and loads the `en` locale. The `router` instance is shared across tests, so its current route carries over from one test to the next.
- The tests use promise chains (returned promises) instead of `async/await`.
- The orders tab needs only the page's own key (`read Order`). The products tab additionally needs `read StockLevel`.
- Selecting the default products tab by click removes `tab` from the URL, so the default is not written to the query.
