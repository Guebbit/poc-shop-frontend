---
source: src/modules/inventory/views/PreordersBoard.vue
source_sha256: ea79a8108ff5f0c8a021b87ced540751a48ee4356a139f5d42e8889db6e3ca60
context_sha256: da26844d4f73eee12456d9e73102af922bb00824056df4d6d26d6cb6392e28a3
generated_at: 2026-12-14T11:22:19.108814+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/views/PreordersBoard.vue

## Purpose
The staff preorder board page. It has two tabs over data the backend already holds: "Products" (allowance and units by state per product) and "Fulfillment orders" (one row per fulfillment order, with the Late and Due-soon filters). The tab and the product filter are stored in the URL query (`?tab=`, `?productId=`), so links and reloads open the same view. The page itself needs only `display:Order`.

## Key elements
- **Named component block**: a plain `<script>` that exports `name: 'PreordersBoardPage'`. This gives the component a stable name for devtools and `<KeepAlive>`, which `<script setup>` can't declare.
- **`BoardTab`**: the type `'products' | 'orders'`.
- **`tabs`** (computed): `['products', 'orders']` if `session.can('read', 'StockLevel')`, otherwise `['orders']`.
- **`firstTab`** (computed): `'products'` if the viewer has it, otherwise `'orders'`.
- **`initialTab()`**: reads `route.query.tab`. It falls back to `firstTab` if the requested tab isn't available to this viewer.
- **`activeTab`**: a ref that holds the current tab.
- **`productId`**: a ref seeded from `route.query.productId` when that is a string.
- **`productLabel`**: a ref with the product name. It is set only when the products tab supplies it.
- **`syncUrl()`**: calls `router.replace` to write `tab` and `productId` into the query, so these changes don't add history entries. It keeps the other query params. The `tab` param is omitted when it equals `firstTab`.
- **`selectTab(tab)`**: sets `activeTab` and syncs the URL.
- **`showOrders(id, title)`**: handler for the products table's `show-orders` event. It sets the product filter and label, then switches to the orders tab.
- **`clearProduct()`**: clears the product filter and label, then syncs the URL.
- **Template**: a `v-tabs` bar, with `data-test="preorders-tab-<tab>"` on each tab, and a `v-tabs-window`. The window shows `PreorderProductsTable` only when the viewer has the products tab. `PreorderFulfillmentTable` always shows.

## Relationships
- **`src/modules/inventory/components/PreorderProductsTable.vue`**: rendered in the products tab. Its `show-orders` event is handled by `showOrders`.
- **`PreorderFulfillmentTable`** (imported from `@/modules/delivery`): rendered in the orders tab. It receives `product-id` and `product-label`, and its `clear-product` event is handled by `clearProduct`.
- **`src/modules/inventory/tests/preorders-board-view.spec.ts`**: the spec for this view.
- `LocaleEntries.vue`, `AdminAuditTab.vue` and `WebhookDeliveries.vue` are graph neighbors. This file doesn't import them or show a direct interaction with them.

## Notes
- `activeTab` and `productId` are read from the route once, at setup. The code has no watcher on `route.query`, so later external query changes don't update them.
- `showOrders` and `clearProduct` discard the `syncUrl()` promise with `void`, plus an ESLint disable comment. The comment says failures reach `router.onError`.
- When the viewer lacks `read:StockLevel`, the products tab is hidden. A `?tab=products` URL falls back to the orders tab.
- When the viewer lacks `read:StockLevel`, the first tab is `orders`, so `tab` is omitted from the URL for that tab.
- The tab labels use the i18n keys `preorders-page.tab-products` and `preorders-page.tab-orders`.
