---
source: src/modules/inventory/composables/use-watch-availability.ts
generated_at: 2026-12-14T11:16:18.551609+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/composables/use-watch-availability.ts

## Purpose
Reads the availability of the products a screen shows and keeps it current. It reads when the product ids change, and again when the shopper returns to the tab (window `focus`, or `visibilitychange` to a non-hidden state). It is not a poll. Results are written to the `products` module's availability store, and `inventory` is the only writer because it owns the backend read.

## Key elements
- `fetchAvailability(productIds, staleTime)` is an exported async helper.
  - It dedupes the ids and keeps only those with no recorded `availabilityAskedAt`, or whose entry is at least `staleTime` ms old.
  - It splits the remaining ids into batches of 100 (`AVAILABILITY_BATCH`, the contract's cap on `id`) and calls `listProductAvailability({ id })` once per batch, in parallel.
  - For every id in a batch it calls `recordAvailability(productId, answeredItem, now)`. An id the server did not return is recorded with `undefined`, meaning it was left out.
  - The promise rejects if any request fails. Batches that already stored their results keep them.
- `useWatchAvailability(productIds, staleTime)` is the composable.
  - `productIds` is a getter, so a new page of results is followed.
  - It starts a `watch` with `immediate: true`.
  - It registers `focus` and `visibilitychange` listeners.
  - It removes both listeners with `onScopeDispose`.
  - Read failures are caught and logged with `debug('http', ...)`. The screen keeps the answers it already had.
  - It calls `useResetOnViewerChange` (imported from `@/infrastructure/utils/use-reset-on-viewer-change.ts`). When the viewer changes, it clears the availability store and refreshes.
- `idBatches` is an internal helper that slices ids into batches.

## Relationships
- `src/infrastructure/utils/logger.ts` provides `debug`, used to log failed reads.
- `@/modules/products` provides `availabilityAskedAt`, `recordAvailability` and `clearAvailability`, the availability store this file writes to.
- `@api` provides `listProductAvailability`, the `GET /products/availability` call.
- `src/modules/inventory/components/AvailabilityWatcher.vue` and `src/modules/inventory/index.ts` are neighbors in the dependency graph. The file's content does not show how they use it.
- `src/modules/inventory/tests/use-watch-availability.spec.ts` and `src/modules/inventory/tests/availability-fetch.spec.ts` are the tests for the composable and for the fetch logic.

## Notes
- `staleTime` is chosen by the caller. The doc comments give 0 for a product page, which reads every time, and 30 s for a list.
- `focus` and `visibilitychange` trigger the same `refresh`, so a single return to the tab can fire two refreshes. Both go through `staleTime` filtering in `fetchAvailability`.
- The viewer-change reset clears the store because staff see hidden products that a guest does not.
- The `focus` listener is added on the global `addEventListener`, and `visibilitychange` on `document`. Both must run inside an effect scope for cleanup to happen.
