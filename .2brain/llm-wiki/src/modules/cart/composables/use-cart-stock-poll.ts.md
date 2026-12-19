---
source: src/modules/cart/composables/use-cart-stock-poll.ts
generated_at: 2026-12-19T11:20:10.469457+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-cart-stock-poll.ts

## Purpose
A Vue composable that re-reads `GET /cart` on a timer while the cart page is open, so each line's `availability` flag tracks stock on the shelf. It is opt-in: if `VITE_CART_STOCK_POLL_SECONDS` (or the runtime `CART_STOCK_POLL_SECONDS`) is unset, `0` or invalid, it registers no timer and no listener.

## Key elements
- `useCartStockPoll()` is the only export. Call it from a component's setup. It returns `void`, and its lifetime is the calling scope's.
- Interval knob: it reads `runtimeValue('CART_STOCK_POLL_SECONDS')` first and falls back to `import.meta.env.VITE_CART_STOCK_POLL_SECONDS`. It parses the result with `stockPollIntervalMs`. If that returns `undefined`, the composable exits early.
- `owner`: the viewer id captured from the session store when the page opens. It is `undefined` for a guest.
- `stillOwner`: a computed that is true only if there was an owner, the session is authenticated, and the viewer id still matches `owner`.
- `ended`: a latch set the first time `stillOwner` turns false. Switching back to the original account does not resume polling.
- `visible`: tracks `document.visibilityState` through a `visibilitychange` listener.
- `tick()`: calls `cartStore.pollCart()`. A failure is logged with `debug('http', ...)` and retried on the next tick.
- Main `watch` (immediate): runs while `stillOwner && !ended && visible`. It clears any existing interval and starts `setInterval(tick, intervalMs)`. If the previous state was explicitly `false`, it also calls `tick()` once.
- `onScopeDispose`: clears the interval and removes the visibility listener.

## Relationships
- `src/modules/cart/domain/index.ts` and `src/modules/cart/domain/stock-poll.ts`: supply `stockPollIntervalMs`, which turns the configured value into milliseconds or `undefined`.
- `src/modules/cart/store.ts`: supplies `useCartStore().pollCart`. The store decides what a tick may do. It yields to any write in flight and drops a response that a fresher call has overtaken.
- `src/infrastructure/utils/logger.ts`: supplies `debug`, used for poll-failure messages.
- `src/modules/cart/components/SignedInCart.vue`: a neighbor in the dependency graph. It is presumably where the composable is called from the page setup, though that is not visible in this file.
- `src/modules/cart/index.ts`: a neighbor in the dependency graph. The file does not show whether it re-exports the composable.
- `src/modules/cart/tests/use-cart-stock-poll.spec.ts`: the spec for this composable.

## Notes
- The first start does not tick, because the page has just read the cart. Only a return from hidden (`wasRunning === false`) triggers an immediate read.
- Guests are never polled, since they have no server copy of the cart.
- The poll stops for good once the signed-in person changes. This is not undone if the original owner signs back in.
- It must be called inside an active effect scope (for example a component's setup) so that `onScopeDispose` cleans up.
- It also depends on `@/infrastructure/runtime-config` (`runtimeValue`) and `@/infrastructure/session.ts` (`useSessionStore`), which are not listed as graph neighbors.
- See `docs/modules/cart-guest.md` for the broader design.
