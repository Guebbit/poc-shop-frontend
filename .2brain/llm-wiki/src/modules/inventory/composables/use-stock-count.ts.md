---
source: src/modules/inventory/composables/use-stock-count.ts
generated_at: 2026-12-14T11:16:03.379871+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/composables/use-stock-count.ts

## Purpose
A Vue composable that fetches the shelf count for products on screen and publishes it to the `products` module, so the product page can show it beside the availability signal. It only makes requests for users holding `read:StockLevel`. Everyone else makes no request.

## Key elements
- `useStockCount(productIds)`: the only export. It takes `productIds`, a getter returning `readonly string[]`, so route changes are followed. It returns `void`.
  - It sets up a `watch` with `immediate: true`. The watch source is the tuple `[productIds(), session.can('read', 'StockLevel')]`.
  - On each run, for every product ID it first calls `recordStockCount(productId, undefined)` to clear any previous count.
  - If the user may not read stock levels, it skips that product and makes no request.
  - Otherwise it calls `getInventoryLevel(productId)` and records `level.available` through `recordStockCount`.
  - A failed read is caught and logged with `debug('http', ...)`. The count stays cleared and the page shows the availability signal alone.

## Relationships
- `src/infrastructure/utils/logger.ts`: provides `debug`, used to log failed reads.
- `src/modules/inventory/components/AvailabilityWatcher.vue`, `src/modules/inventory/index.ts` and `src/modules/inventory/tests/use-stock-count.spec.ts` are graph neighbors. The file itself shows no direct interaction with them.

## Notes
- The count is cleared with `undefined` before each fetch, and also when the user lacks permission. This means a stale count is never left behind.
- Each watch run fires one request per product ID, with no batching, cancellation or ordering guard visible. A slow earlier response could therefore overwrite a newer count for the same product.
- Errors are intentionally swallowed at debug level. The count is a bonus, and the page already says whether the product can be ordered.
- The count is read through `getInventoryLevel` (`GET /inventory/levels/{id}`, the staff read) from `@api`, and written with `recordStockCount` from `@/modules/products` to `availability.ts`. The permission check uses the session store from `@/infrastructure/session.ts`.
