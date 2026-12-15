---
source: src/modules/inventory/tests/use-stock-count.spec.ts
generated_at: 2026-12-14T11:21:39.460464+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/use-stock-count.spec.ts

## Purpose
Vitest spec for the `useStockCount` composable. It checks that the shelf count is fetched and recorded only for users holding the `read:StockLevel` permission, and that failures are handled quietly.

## Key elements
- **`vi.mock('@api', ...)`**: keeps the real `@api` exports and replaces `getInventoryLevel` with a mock.
- **`shownIds`**: stub getter that returns `['p1']`. It is passed to the composable as the ids the host is showing.
- **`renderNothing`**: render function that returns an empty `div`.
- **`mountHost`**: mounts a throwaway component whose `setup()` only calls `useStockCount(shownIds)`.
- **`beforeEach`**: sets a fresh Pinia, calls `clearAvailability()`, and resets the `getInventoryLevel` mock.
- **Tests** (`describe('useStockCount')`):
  - With permission (`useSessionStore().can` mocked to `true`), it calls `getInventoryLevel('p1')`. `stockCountOf('p1')` is then `4`.
  - Without permission (`can` mocked to `false`), it makes no request. The test asserts `stockCountOf('p1')` satisfies `toBeUndefined()`.
  - When the request rejects with `Error('network down')`, nothing is recorded. The test passes without any exception.

## Relationships
- Tests `useStockCount` from `src/modules/inventory/composables/use-stock-count.ts`.
- Uses `aLevel` from `src/modules/inventory/tests/inventory-fixtures.ts` to build the mocked inventory level (`productId`, `available`).
- Reads results through `stockCountOf` and resets state through `clearAvailability`. Both come from `@/modules/products`, which the module doc calls the "kernel port the product page shows".
- Controls permissions by spying on `can` in the session store from `@/infrastructure/session.ts`, which is imported by the spec but is not one of its graph neighbors.

## Notes
- Each test awaits `flushPromises()` after mounting, so the asynchronous fetch settles before the assertions run.
- Permission is stubbed with `vi.spyOn(...).mockReturnValue`. The spec never checks which permission string is passed to `can`.
