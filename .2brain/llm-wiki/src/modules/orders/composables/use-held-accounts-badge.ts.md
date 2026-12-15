---
source: src/modules/orders/composables/use-held-accounts-badge.ts
source_sha256: 314c018e16a66010438159a66f2bd7c815572239dd6f7bf3027a289023f6e88b
context_sha256: 2ef9168f537ae07aa7b9e589390ed04a95eeb02c7c70697f2af72fc18a67eadd
generated_at: 2026-12-14T11:52:27.334298+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/composables/use-held-accounts-badge.ts

## Purpose
Provides the composable that supplies the count shown on the held-accounts nav entry. That count is the number of accounts flagged for review that nobody has acted on. It comes from the held-accounts list's own total and is only loaded for a viewer who may read purchase holds. It uses the shared badge refresh triggers.

## Key elements
- `useHeldAccountsBadge()` is the only export. It returns a `Ref<number | undefined>`, which is the number to show, or `undefined` while there is nothing to show. It should be called once, from the nav entry's `badge` accessor.
  - It reads `reviewTotal` from the badge store through `storeToRefs`.
  - It calls `useBadgeRefresh` (the shared badge refresh helper) with these options:
    - `readerId` is a computed value. It is the session viewer's `id` when `session.can('read', 'PurchaseHold')` is true, and `undefined` otherwise.
    - `read(forced)` delegates to `store.loadReviewTotal(forced)`.
    - `clear()` sets `reviewTotal.value` to `undefined`.

## Relationships
- `../held-accounts-badge-store` supplies `useHeldAccountsBadgeStore`. The store holds `reviewTotal` and implements `loadReviewTotal`. This composable returns the store's ref directly and resets it on `clear`.
- `src/modules/orders/module.ts` and `src/modules/orders/index.ts` are graph neighbors of this file. The file content doesn't show how they use it. The doc comment says the nav entry's `badge` accessor calls it.

## Notes
- The permission check lives in `readerId`, which uses the session store's `can('read', 'PurchaseHold')` and viewer id. A viewer without read access to `PurchaseHold` has an `undefined` reader id. This file doesn't show what `useBadgeRefresh` does with an `undefined` id. The `clear` callback exists to reset the count.
- The refresh triggers are owned by `useBadgeRefresh`; this file only supplies the reader identity, the read callback and the clear callback.
- The returned ref is the store's own state, so the value is shared across callers.
