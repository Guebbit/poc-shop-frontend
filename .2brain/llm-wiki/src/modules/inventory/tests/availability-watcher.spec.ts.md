---
source: src/modules/inventory/tests/availability-watcher.spec.ts
generated_at: 2026-12-19T11:25:58.126316+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/availability-watcher.spec.ts

## Purpose
Vitest spec for `AvailabilityWatcher.vue`, the renderless component a product view renders from the `availability-watch` slot. It checks that the component reads availability for the ids it is given, and reads the shelf count only when the host asks for it.

## Key elements
- `vi.mock('@api', ...)`: keeps the real `@api` exports and replaces `listProductAvailability` and `getInventoryLevel` with mocks.
- `mountWatcher(props)`: helper that mounts `AvailabilityWatcher` with `productIds`, `staleTime` and an optional `withStockCount`, and returns the wrapper.
- `beforeEach`:
  - Sets a fresh active Pinia.
  - Calls `clearAvailability()`.
  - Stubs `useSessionStore().can` to return `true`.
  - Resets both API mocks. `listProductAvailability` resolves with one `p1` item (`preorder`, `2027-03-15`). `getInventoryLevel` resolves with `aLevel({ productId: 'p1', available: 4 })`.
- Tests:
  1. Mounting with `['p1']` calls `listProductAvailability({ id: ['p1'] })`. `availabilityOf('p1')?.availability` becomes `'preorder'`, and the wrapper text is empty.
  2. Without `withStockCount`, `getInventoryLevel` is not called and `stockCountOf('p1')` is `toBeUndefined`.
  3. With `withStockCount: true` and the permission check passing, `stockCountOf('p1')` is `4`.

## Relationships
- Tests `src/modules/inventory/components/AvailabilityWatcher.vue` through its props and its effects on the store. It never inspects the component's internals.
- Uses `aLevel` from `src/modules/inventory/tests/inventory-fixtures.ts` to build the inventory level returned by the mocked `getInventoryLevel`.
- Reads results through `availabilityOf`, `stockCountOf` and `clearAvailability`, imported from `@/modules/products`. These are the "kernel port" the component writes to.
- Stubs the permission check on `useSessionStore`, imported from `@/infrastructure/session.ts`.

## Notes
- The permission check is always stubbed to `true`. The spec does not cover the case where the viewer is not allowed to see the count, even though the third test's title mentions "the viewer may".
- Every test uses `staleTime: 0`, and `flushPromises()` is awaited before assertions.
