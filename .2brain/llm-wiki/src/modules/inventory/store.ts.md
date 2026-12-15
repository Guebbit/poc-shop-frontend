---
source: src/modules/inventory/store.ts
source_sha256: 01b550b84bf4f43c9627f9a5d7cecef6597e9c9e12bc23920f0710fbfa71d90d
context_sha256: 30347b7951d0d4828da532a5b9005d433745d7b3ac1ed4565e260880d617d875
generated_at: 2026-12-14T11:17:31.665207+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/store.ts

## Purpose
Pinia store (`useInventoryStore`) for the inventory domain: the stock board (per-product shelf counts), the stock-movement ledger, and preorder allowances. It wraps `useStructureRestApi` for shared loading bookkeeping. Writes reload the affected views before resolving, so callers never see counters the views haven't caught up with.

## Key elements
- **`useInventoryStore`**: the Pinia setup store, and the file's main export.
- **State**:
  - `movements` and `movementsTotal`: the ledger page and its server-side `meta.totalItems`.
  - `levels` and `levelsTotal`: the board page and its total.
  - `preorderLevels`: the full list of preorder allowances.
  - `loading`: comes from `useStructureRestApi`.
- **`fetchMovements(query?)`**: loads a ledger page. It remembers the last query and repeats it when called with no argument.
- **`fetchLevels(query?)`**: loads a board page, most scarce first, with an optional `lowOnly` filter. It also remembers its last query.
- **`fetchPreorderLevels()`**: walks every page at the contract's maximum page size and replaces the whole list.
- **`setLimit(productId, backorderLimit)`**: sets the preorder limit (`null` is accepted by the signature; `0` closes preordering) through `updateInventoryLevel`, then reloads the board. It is absolute and idempotent, needs no idempotency key, and leaves no ledger row.
- **`receive(productId, quantity, note?)`**: records a delivery. `quantity` must be strictly positive. `onHand` rises and `reserved` doesn't. It sends a per-product `Idempotency-Key`.
- **`adjust(productId, delta, note?)`**: a signed stocktake correction, usually negative (shrinkage). It also uses a per-product idempotency key.
- **`sweep()`**: calls `sweepReservations` to release expired holds, reloads both views, and resolves with the count of holds released.
- **`reloadAfterWrite`**: reloads movements and then levels, in sequence, and hands back the write's result. Its body is cut off in the source I was given.
- **`rereadAfterFault`**: after a server fault (status >= 500) or an unknown-outcome error, reloads best-effort, then rethrows the original error.
- **`refetchLevelsThen`**: a helper that reloads the board and returns the given value.

## Relationships
- **API and infrastructure**:
  - It calls the generated `@api` functions: `listStockMovements`, `listInventoryLevels`, `listPreorderLevels`, `receiveStock`, `adjustStock`, `updateInventoryLevel` and `sweepReservations`.
  - It uses `queryClient`, `useIdempotencyKeys`, the `isAnswered`/`isOutcomeUnknown` error helpers, and `useResetOnViewerChange` (imported, but its use isn't visible in the portion shown).
- **Components** (`StockBoard`, `MovementLedger`, `StockMovementForm`, `OpeningStockField`, `BackorderLimitDialog`, `PreorderProductsTable`): these neighbors are in the same module and relate to this store through the dependency graph. The shown code doesn't say which store members each one uses.
- **`index.ts`**: the module entry point, which is related to this file in the graph.
- **Tests**: `src/modules/inventory/tests/store.spec.ts` covers the store directly. The other specs belong to the component neighbors.

## Notes
- The store does no arithmetic on counts. `available` is derived server-side, and rows shown are always the API's.
- Writes reload sequentially, ledger first and then board, so the board never shows a number the ledger hasn't yet explained.
- Idempotency keys are held per product. A retry after a lost connection resends the same key, and a fault spends the key.
- `receive` and `adjust` share one pattern: get the key, send the write, `settle()` the key, then reload. On error they settle with the error and then run `rereadAfterFault`.
