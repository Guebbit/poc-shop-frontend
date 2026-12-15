---
source: src/modules/stock-alerts/store.ts
source_sha256: f449b26926cd012bcc146830b1d4da3064a709ecd7103c08bd9e1adda4d46c17
context_sha256: 4a37f9a3c0bbcacaf873defe5be321e6e5a5317f553c75e5aab6b974a8ca31f4
generated_at: 2026-12-14T12:56:48.678674+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/store.ts

## Purpose
Pinia store (`useStockAlertsStore`) holding the signed-in shopper's open "notify me when back in stock" requests. Every action replaces the local list wholesale with the API's response, so the UI state always matches the server.

## Key elements
- **`useStockAlertsStore`**: the only export. A setup-style Pinia store with id `'stock-alerts'`.
- **`items`**: ref of open `StockAlert[]` (product id plus when it was asked), newest first.
- **`isAsked(productId)`**: returns whether a request is open, using a computed `Set` of product ids for O(1) lookups.
- **`loading`**: the loading flag from the toolkit's `useStructureRestApi` (resource key `'stock-alerts'`, shared `queryClient`).
- **`fetchStockAlerts()`**: loads the list through `listStockAlerts`.
- **`ensureStockAlerts()`**: a shared, memoized read for buttons.
  - The first call fetches the list and later calls reuse that promise.
  - On failure it shows one error toast via `notifyErrorMessages`, clears the memo so the next caller retries, and resolves to `undefined`. It never rejects.
- **`ask(productId)`**: calls `createStockAlert({ productId })` (`POST /stock-alerts`). The code comment says it is idempotent server-side.
- **`cancel(productId)`**: calls `deleteStockAlert(productId)`.
- **`replaceItems(call)`** (internal): wraps a call in `fetchAny`. It takes a ticket from `createRequestTickets()` and writes `data.items` into `items` only if the ticket is still valid. It then returns the current `items.value`.

## Relationships
- Uses `listStockAlerts`, `createStockAlert` and `deleteStockAlert` from `@api`, and the `StockAlert` type from `@types`.
- Uses `useStructureRestApi` and `useNotificationsStore` from `@guebbit/vue-toolkit`.
- Uses `queryClient`, `notifyErrorMessages`, `createRequestTickets` and `useResetOnViewerChange` from `@/infrastructure`.
- Neighbors:
  - `src/modules/stock-alerts/components/NotifyMeButton.vue` and `src/modules/stock-alerts/views/StockAlerts.vue` are the UI consumers in this module. Judging by the store's API, the button would use `isAsked`, `ensureStockAlerts`, `ask` and `cancel`. The file itself does not show this.
  - `src/modules/stock-alerts/index.ts` is in the module's dependency graph with this file.
  - `src/modules/stock-alerts/tests/store.spec.ts` and `src/modules/stock-alerts/tests/notify-me-button.spec.ts` are the specs linked to this file.

## Notes
- **Stale answers:** the ticket mechanism stops a slow older response from overwriting a newer one. It also drops all in-flight responses when the viewer changes.
- **Viewer change:** `useResetOnViewerChange` resets the tickets, empties `items`, and clears the shared promise, so the next person's button queries the server again.
- **Return values:** `ask`, `cancel` and `fetchStockAlerts` resolve with the list the store holds, which is not necessarily the response they just received if a fresher one landed first.
- **Errors:** `fetchStockAlerts`, `ask` and `cancel` do not catch errors themselves. Only `ensureStockAlerts` toasts and swallows them.
