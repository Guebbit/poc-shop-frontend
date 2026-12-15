---
source: src/modules/orders/purchase-holds-store.ts
source_sha256: 0e874a2352fb82b54b94d87a6d18b34ffa583df4b27c8a69f91a229cdef09467
context_sha256: 1c8cc44b99fcd72629abac7f727844b32ca45ac85fcddd7494200364e22197d3
generated_at: 2026-12-14T11:55:03.564820+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/purchase-holds-store.ts

## Purpose
Pinia store backing the staff "held accounts" list. It holds one page of `GET /purchase-holds` results, the two filters, and the two write actions (`placeHold`, `liftHold`). Rows are kept as the API returned them rather than going through the toolkit's CRUD cache, since an account's standing has no id of its own. After a write, the page is reloaded.

## Key elements
- `usePurchaseHoldsStore` is the Pinia store (id `purchase-holds`). It exposes these members:
  - `items`: the `HeldAccount[]` rows of the page on screen.
  - `filters`: `{ held?: true; review?: true }`. The `held` filter selects accounts under a hold right now. The `review` filter selects accounts flagged for review that nobody has acted on. An absent key means no filtering on that criterion.
  - `pageCurrent`, `pageSize` (default 10), `pageTotal`: the pager state. `pageTotal` is clamped to at least 1.
  - `loading`: true while a read or a write is in flight.
  - `load()`: calls `listPurchaseHolds` with the page, page size and filters. It stores `items` and `pageTotal`. Failures reject so the caller can report them.
  - `placeHold(userId, hold)`: calls `placePurchaseHold` (`POST /purchase-holds/{userId}/place`). It then reloads the page and refreshes the badge, and resolves with the returned `HeldAccount`.
  - `liftHold(userId)`: calls `liftPurchaseHold` (`POST /purchase-holds/{userId}/lift`). It ends the hold immediately. It also counts as the staff review and restarts the cancellation count. It then reloads and refreshes the badge, and resolves with the returned account.
- `refreshBadge` is a module-private helper. It calls `useHeldAccountsBadgeStore().loadReviewTotal(true)` and swallows any error.

## Relationships
- `src/modules/orders/held-accounts-badge-store.ts`: `refreshBadge` calls its `loadReviewTotal(true)` after each hold placed or lifted, so the nav badge's flagged count stays current.
- `src/modules/orders/views/HeldAccounts.vue`: the view that drives this store. It binds the list state, filters and pager, and it invokes `load`, `placeHold` and `liftHold`. `useListUrlState` watches `filters` and `pageCurrent`, per the comment in the file.
- `src/modules/orders/tests/purchase-holds-store.spec.ts` and `src/modules/orders/tests/held-accounts-view.spec.ts`: the store's spec and the view's spec, respectively.
- `src/modules/orders/index.ts`: the module's index file, listed as a neighbor in the dependency graph.
- External dependencies: `@api` (`listPurchaseHolds`, `placePurchaseHold`, `liftPurchaseHold`), `@types` (`HeldAccount`, `PlacePurchaseHoldRequest`) and `useResetOnViewerChange`.

## Notes
- `load()` failures reject and are not caught here. The page is expected to report them. Badge refresh failures are swallowed.
- `loading` is only set by `load()`. It is cleared in `finally`, so a rejected read also clears it. The write calls themselves do not set it, although the doc comment says it covers writes.
- The viewer-change reset clears only `items`. It deliberately leaves `filters` and `pageCurrent` alone. `useListUrlState` watches them, and resetting them on a mounted page would call `router.replace` against the navigation the sign-out is already making.
- The reload and the badge refresh in `placeHold` and `liftHold` run in parallel with `Promise.all`. The returned account only resolves after both finish.
