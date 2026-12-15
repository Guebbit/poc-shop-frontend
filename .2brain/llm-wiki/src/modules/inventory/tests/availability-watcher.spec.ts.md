---
source: src/modules/inventory/tests/availability-watcher.spec.ts
generated_at: 2026-12-14T11:17:55.234759+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/availability-watcher.spec.ts

## Purpose
Vitest spec for `AvailabilityWatcher.vue`, the renderless component a product view renders from the `availability-watch` slot. It checks that the component reads availability for the ids it is given, and reads the shelf count only when the host asks for it.

## Key elements
- `vi.mock('@api', ...)`: keeps the real `@api` exports but replaces `listProductAvailability` and `getInventoryLevel` with mocks.
- `mountWatcher(props)`: mounts `AvailabilityWatcher` with `productIds`, `staleTime` and optional `withStockCount`, and returns the wrapper.
- `beforeEach`:
  - Sets a fresh Pinia and calls `clearAvailability()`.
  - Spies on `useSessionStore().can` so it returns `true`.
  - Resets both API mocks. `listProductAvailability` resolves `p1` as `preorder` with date `2027-03-15`. `getInventoryLevel` resolves `aLevel({ productId: 'p1', available: 4 })`.
- Tests in `describe('AvailabilityWatcher')`:
  1. The watcher calls `listProductAvailability({ id: ['p1'] })` and `availabilityOf('p1')?.availability` is `'preorder'`. The wrapper text is empty.
  2. Without `withStockCount`, `getInventoryLevel` is not called and `stockCountOf('p1')` is checked with `toBeUndefined`.
  3. With `withStockCount: true` and a permitted viewer, `stockCountOf('p1')` is `4`.

## Relationships
- Tests `src/modules/inventory/components/AvailabilityWatcher.vue` by mounting it with props.
- Uses `aLevel` from `src/modules/inventory/tests/inventory-fixtures.ts` to build the mocked inventory level.
- Reads results through `availabilityOf`, `stockCountOf` and `clearAvailability` from `@/modules/products` (the "kernel port"). It also uses `useSessionStore` from the session module (`@/infrastructure/session.ts`) for the permission check. Neither is a graph neighbor of this file.

## Notes
- `can` is mocked to `true` for every test, so the spec never exercises a viewer who lacks permission. The third test's "viewer may" condition is only the always-true stub.
- All tests use `staleTime: 0`. Staleness and caching behavior are not covered.
- Each test awaits `flushPromises()` before asserting.
