---
source: src/modules/orders/held-accounts-badge-store.ts
source_sha256: eb186908211e15f7153fea624d91eeb0e91acf3eac7d1448f8a4cc8f9d947640
context_sha256: 7b2aa677ac23df59b692bd49492909a5ab43c6f345e7bc73cceb92dc6ca31b98
generated_at: 2026-12-14T11:54:12.419390+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/held-accounts-badge-store.ts

## Purpose
Pinia store that holds the count behind the staff "held accounts" nav badge (accounts flagged for purchase-hold review). It is deliberately separate from the list's store: the badge accessor runs in the shell's entry chunk, while the list's store must stay in the orders route chunk.

## Key elements
- **`useHeldAccountsBadgeStore`**: Pinia setup store with id `'held-accounts-badge'`.
- **`reviewTotal`**: `ref<number>()`. It is `undefined` until the count is read, and again after sign-out (per the doc comment).
- **`loadReviewTotal(forced = false)`**: Fetches the count and stores `page.meta.totalItems` in `reviewTotal`.
  - It calls `listPurchaseHolds({ pageSize: 1, review: true }, asPassive())`. One row is enough because only `meta.totalItems` is read.
  - The request is passive: the app asks, not the person.
  - It goes through `fetchAny` from `useStructureRestApi` (resource key `'held-accounts-badge'`, shared `queryClient`). The count is not a record, so only `fetchAny` is used.
  - The query key is `['review-total', viewerId ?? 'guest']`, with `staleTime: BADGE_FRESH_MS`.
  - `forced = true` skips the freshness window.
  - If the fetch resolves with no page, `reviewTotal` is left unchanged.

## Relationships
- **`src/modules/orders/composables/use-held-accounts-badge.ts`**: A neighbor in the dependency graph. It is the likely consumer of this store, but that is not visible in this file.
- **`src/modules/orders/index.ts`**: A neighbor in the dependency graph. Its exact link to this store is not visible in this file.
- **`src/modules/orders/purchase-holds-store.ts`**: The list's store, which this file is kept apart from so the entry chunk doesn't pull in the route chunk. This file does not import it. Both read purchase holds, and this one uses `listPurchaseHolds` from `@api` directly.
- Imports `useSessionStore` (viewer id for the cache key), `queryClient`, `asPassive`, and `BADGE_FRESH_MS` (the badge freshness window).

## Notes
- Keep this module's imports light. It must stay safe to load in the shell's entry chunk.
- The cache key includes the viewer id, falling back to `'guest'`, so counts are not shared between viewers.
- `HeldAccount` is only a type parameter for the REST slice. No records are stored here.
