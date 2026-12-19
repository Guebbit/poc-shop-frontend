---
source: src/modules/inventory/tests/use-stock-count.spec.ts
generated_at: 2026-12-19T11:26:17.647137+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/use-stock-count.spec.ts

## Purpose
Vitest spec for the `useStockCount` composable. It checks that the shelf count is fetched and recorded only for a session holding `read:StockLevel`, and that the count is then readable through the products module's `stockCountOf`.

## Key elements
- `vi.mock('@api', ...)`: keeps the real `@api` exports and replaces `getInventoryLevel` with a `vi.fn()`.
- `shownIds`: returns `['p1']`, the ids the probe component is showing.
- `renderNothing`: render function that returns an empty `div`.
- `mountHost()`: mounts a minimal component whose `setup()` calls `useStockCount(shownIds)`, so the composable runs inside a real component lifecycle.
- `beforeEach`: sets a fresh Pinia, calls `clearAvailability()`, and resets the `getInventoryLevel` mock.
- Tests:
  - **Permitted user**: `useSessionStore().can` is mocked to return `true` and `getInventoryLevel` resolves `aLevel({ productId: 'p1', available: 4 })`. The test expects a call with `'p1'` and `stockCountOf('p1')` to be `4`.
  - **Non-permitted user**: `can` returns `false`. The test expects no API call and nothing recorded for `'p1'` (`toBeUndefined`).
  - **Failed read**: `getInventoryLevel` rejects with `Error('network down')`. The test expects nothing recorded for `'p1'` (`toBeUndefined`) and no throw.

## Relationships
- `src/modules/inventory/composables/use-stock-count.ts`: the unit under test, imported as `useStockCount`.
- `src/modules/inventory/tests/inventory-fixtures.ts`: supplies `aLevel`, which builds the inventory level the mocked API returns.
- Also imports `stockCountOf` and `clearAvailability` from `@/modules/products`, `useSessionStore` from `@/infrastructure/session.ts` (its `can` is spied on to simulate permission), and `getInventoryLevel` from `@api` (mocked).

## Notes
- Each test calls `flushPromises()` after mounting, so the async fetch finishes before the assertions run.
- The permission check is stubbed through `can`, so the tests don't depend on how `read:StockLevel` is actually resolved.
- `clearAvailability()` in `beforeEach` is needed because the products store state would otherwise carry over between tests.
