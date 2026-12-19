---
source: src/modules/inventory/composables/use-watch-availability.ts
generated_at: 2026-12-19T11:25:28.112234+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/composables/use-watch-availability.ts

## Purpose
Reads product availability for the products a screen shows and keeps it current. It reads when the ids change and again when the shopper returns to the tab (window `focus`, or the tab becoming visible). It is not a poll. Results are written into the `products` module's availability store, and `inventory` is the only writer because it owns the backend read.

## Key elements
- `fetchAvailability(productIds, staleTime)`: dedupes the ids and skips any whose last read is newer than `staleTime` ms (`staleTime` of 0 reads every time). The remaining ids go out in batches of at most 100 (`AVAILABILITY_BATCH`, the contract's cap on `id`) via `listProductAvailability`. Each requested id is recorded with `recordAvailability`, and an id the server did not answer is recorded as `undefined`, meaning left out. The promise rejects if a request fails, and batches already stored stay.
- `useWatchAvailability(productIds, staleTime)`: the composable that sets up the watching for the calling scope.
  - `productIds` is a getter, so a new page of results is followed.
  - It runs an immediate `watch` on the ids.
  - It adds `focus` and `visibilitychange` listeners. The visibility handler refreshes unless the tab is `hidden`.
  - It calls `useResetOnViewerChange`, which runs `clearAvailability()` and then refreshes.
  - It removes both listeners in `onScopeDispose`.
- `idBatches` (internal): splits an id list into slices of `AVAILABILITY_BATCH`.

## Relationships
- `src/infrastructure/utils/logger.ts`: `debug('http', ...)` logs a failed read. The failure is swallowed, so the screen keeps the answers it had.
- `src/modules/inventory/components/AvailabilityWatcher.vue`: its path points to a consumer of this composable. The file itself does not reference it.
- `src/modules/inventory/index.ts`: its path suggests it is where the module exposes its public API. The file itself does not show this.
- `src/modules/inventory/tests/use-watch-availability.spec.ts` and `src/modules/inventory/tests/availability-fetch.spec.ts`: these specs cover the composable and `fetchAvailability`, judging by their names.
- Outside the listed neighbors, it also depends on `@api` (`listProductAvailability`), on `@/modules/products` (`availabilityAskedAt`, `recordAvailability`, `clearAvailability`) and on `use-reset-on-viewer-change.ts` in the infrastructure utils.

## Notes
- Suggested `staleTime` values from the docs: 0 on a product page and 30 s on a list.
- Availability is cleared when the viewer changes because staff can see hidden products that a guest cannot.
- `useWatchAvailability` must be called inside an effect scope, such as a component's `setup`, so the cleanup registers.
- The `focus` and `visibilitychange` handlers call `refresh` directly, and `staleTime` still applies to what they fetch. A list with a 30 s `staleTime` skips ids that are still fresh.
- The file references `docs/modules/products.md#availability`.
