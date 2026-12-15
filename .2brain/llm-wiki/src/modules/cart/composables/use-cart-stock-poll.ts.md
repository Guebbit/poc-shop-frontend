---
source: src/modules/cart/composables/use-cart-stock-poll.ts
generated_at: 2026-12-14T10:49:11.816895+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-cart-stock-poll.ts

## Purpose
A Vue composable that re-reads `GET /cart` on a timer while the cart page is open, so each line's `availability` flag tracks the shelf. It is opt-in: if `VITE_CART_STOCK_POLL_SECONDS` (or the runtime `CART_STOCK_POLL_SECONDS`) is unset, `0` or invalid, it registers no timer and no listener. It is called from the page's setup, so the poll lives as long as the page (the checkout is the same page).

## Key elements
- `useCartStockPoll(): void` is the only export. It must be called inside a scope such as a component's setup.
  - It reads the interval with `stockPollIntervalMs(runtimeValue('CART_STOCK_POLL_SECONDS') ?? import.meta.env.VITE_CART_STOCK_POLL_SECONDS)`. The runtime `config.js` value takes precedence over the build `.env`. If the result is `undefined`, it returns immediately.
  - `owner` is the viewer id captured when the page opened. It is `undefined` for a guest.
  - `stillOwner` is a computed that is true while the owner is defined, the session is authenticated and the viewer id is unchanged.
  - `ended` is a latch set the first time `stillOwner` turns false. A later switch back does not resume polling.
  - `visible` tracks `document.visibilityState` through a `visibilitychange` listener.
  - `tick` calls `cartStore.pollCart()`. A failure is logged with `debug('http', ...)` and the next tick retries.
  - The main `watch` runs `stop()`, then starts `setInterval(tick, intervalMs)` whenever `stillOwner && !ended && visible` holds. It uses `immediate: true`.
  - `onScopeDispose` clears the interval and removes the listener.

## Relationships
- `src/modules/cart/domain/index.ts` exports `stockPollIntervalMs`, which parses the raw knob value into a millisecond interval or `undefined`. The parser is presumably implemented in `src/modules/cart/domain/stock-poll.ts`, a graph neighbor; the file itself only imports it from `../domain`.
- `src/modules/cart/store.ts` (`useCartStore`) supplies `pollCart`, which owns the rules for a tick. It yields to any write in flight and drops an answer that a fresher call has overtaken.
- `src/infrastructure/utils/logger.ts` supplies `debug`, used for poll failures.
- `src/modules/cart/components/SignedInCart.vue` is a neighbor in the graph. The file says only that the cart page's setup calls this composable, not which component does.
- `src/modules/cart/index.ts` is a neighbor in the graph. The file shows nothing about how it uses this composable.
- `src/modules/cart/tests/use-cart-stock-poll.spec.ts` is the spec for this composable.

## Notes
- The poll runs only for a signed-in person, in a visible tab, who is still the one who opened the page. Guests are never polled because a guest cart has no server copy.
- When the page opens ready, the immediate start reads nothing, because the page has just read the cart. Only a return from hidden (`wasRunning === false`) triggers an immediate `tick`, since the tab may have missed changes.
- The interval is stopped and recreated on every condition change.
- The file also imports `runtimeValue` (`@/infrastructure/runtime-config`) and `useSessionStore` (`@/infrastructure/session.ts`) for the knob and the viewer identity.
- Further background is in `docs/modules/cart-guest.md`.
