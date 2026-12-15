---
source: src/modules/orders/own-purchase-hold-store.ts
source_sha256: 7c75cb5311a3f2361e6c959f525e9b405e5ebba663645ee0375bd51d78341d31
context_sha256: b1a8b4dab969008f0a2149e370a7621676ecf8f48394ec13570629155c2fb66c
generated_at: 2026-12-14T11:54:48.780620+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/own-purchase-hold-store.ts

## Purpose
A Pinia store holding the signed-in buyer's own purchase hold, which is the `purchaseHold` member that the `orders` module adds to `GET /account`. The account module's profile store keeps only the writable `Account` and drops members added by other modules. This store reads the member itself.

## Key elements
- **`useOwnPurchaseHoldStore`**: the Pinia store, with id `own-purchase-hold`. It is a setup store that returns `{ hold, load }`.
- **`hold`**: a `ref<PurchaseHold>()` with the hold found by the last read. It is `undefined` when there is none.
- **`load(forced = false)`**: calls `getAccount()` and keeps `view.purchaseHold ?? null` through the toolkit's `fetchAny`.
  - The query key is `['own-purchase-hold', viewer id or 'guest']`.
  - `staleTime` is `FRESH_MS` (30 s). `forced` skips that window.
  - It returns `Promise<void>`. A failure rejects, and the caller is expected to ignore it.
- **`FRESH_MS`**: the 30 000 ms freshness window. A page that mounts the notice again soon after reuses the cached read.
- **`useStructureRestApi`**: used only for `fetchAny`, because the hold is not a record. It is configured with `resourceKey: 'own-purchase-hold'` and the shared `queryClient`.

## Relationships
- **`src/modules/orders/components/PurchaseHoldNotice.vue`**: the notice is the consumer implied by the freshness-window comment. It reads `hold` and triggers `load`.
- **`src/modules/orders/index.ts`**: the `orders` module entry point. It is the likely place the store is exposed.
- **`src/modules/orders/tests/own-purchase-hold-store.spec.ts`**: the spec for this store.

## Notes
- **Stale reads are discarded.** Each `load` takes a ticket from `createRequestTickets()`. The result is written to `hold` only if `claim.isSameEra()` still holds, so an answer for a previous viewer cannot land after a viewer change.
- **Viewer change resets the store.** `useResetOnViewerChange` clears `hold` and calls `tickets.reset()`, which invalidates any read still in flight.
- **The cache is per viewer.** The viewer id (taken from `useSessionStore`, or `'guest'`) is part of the query key, so the 30 s freshness window is not shared between people.
- **`null` and `undefined`.** The fetcher normalises a missing hold to `null`, and the store converts it back to `undefined`.
