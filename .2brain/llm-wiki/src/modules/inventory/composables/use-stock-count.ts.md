---
source: src/modules/inventory/composables/use-stock-count.ts
generated_at: 2026-12-19T11:25:14.870325+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/composables/use-stock-count.ts

## Purpose
Vue composable that keeps the shelf count shown beside a product's availability signal up to date. For users who may read stock levels, it fetches each on-screen product's inventory level and records the available count in the `products` module for the product page to display. Users without that permission trigger no request.

## Key elements
- `useStockCount(productIds)`: the only export. It takes a getter returning the product IDs on screen and returns `void`.
  - It sets up a `watch` over `[productIds(), session.can('read', 'StockLevel')]` with `immediate: true`. It reruns when the ID list or the permission changes.
  - For each ID it first calls `recordStockCount(productId, undefined)` to clear any previous count.
  - If the user has no `read:StockLevel` permission, it stops there for that ID and makes no request.
  - Otherwise it calls `getInventoryLevel(productId)` (the `GET /inventory/levels/{id}` staff read). On success it records `level.available`.
  - On failure it logs through `debug('http', ...)` and shows the availability signal alone.

## Relationships
- `src/infrastructure/utils/logger.ts`: provides `debug`, used to log failed stock count reads.
- `src/modules/inventory/components/AvailabilityWatcher.vue` and `src/modules/inventory/index.ts`: neighbors in the dependency graph. The file content shows no direct interaction with them.
- `src/modules/inventory/tests/use-stock-count.spec.ts`: the spec for this composable.
- Outside the listed neighbors, it also imports `getInventoryLevel` from `@api`, `recordStockCount` from `@/modules/products`, and `useSessionStore` from `@/infrastructure/session.ts`.

## Notes
- `productIds` must be a getter, not a plain array, so that route changes are followed.
- Each run clears the stored count (`undefined`) before fetching, so a stale count is not shown while a request is pending or after one fails.
- Requests are not cancelled, and nothing orders their responses. If the watch reruns before an earlier request settles, the earlier response can still call `recordStockCount`.
- Errors are intentionally swallowed. The count is treated as a bonus beside the signal, because the page already says whether the product can be ordered.
