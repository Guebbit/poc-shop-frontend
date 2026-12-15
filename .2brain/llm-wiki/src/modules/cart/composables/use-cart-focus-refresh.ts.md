---
source: src/modules/cart/composables/use-cart-focus-refresh.ts
source_sha256: 1f01db22d91ccf30f215c37723df2f4cd3d130de3ee4c33dc294e9f11b0de2fe
context_sha256: d73a90a10a131a17601aefbe0e4b2cedc475d5a5cfcdb0aa076b25d0838ed243
generated_at: 2026-12-14T10:48:56.384056+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-cart-focus-refresh.ts

## Purpose
A Vue composable that re-reads the cart whenever the shopper returns to the page, either when the window gains focus or when the tab becomes visible. The server's cart may have changed while the screen sat open (another tab, the wishlist, a price or stock change), so returning is a cheap moment to catch up before "Place order". It is event-driven, not a poll.

## Key elements
- `useCartFocusRefresh(): void`: the only export. It gets the cart store, registers listeners, and removes them when the calling scope is disposed.
  - `refresh`: calls `cartStore.pollCart()`. A rejection is caught and logged with `debug('http', ...)`, with no user-facing message, because the page keeps the cart it already has.
  - `onVisibilityChange`: calls `refresh` unless `document.visibilityState` is `'hidden'`.
- Listeners: `focus` on `window` (calls `refresh` directly) and `visibilitychange` on `document` (calls `onVisibilityChange`).
- Cleanup: `onScopeDispose` removes both listeners.

## Relationships
- `../store` (`src/modules/cart/store.ts`): provides `useCartStore()` and `pollCart()`. The store decides what a read may do. Per the file header, `pollCart` yields to any write in flight and drops an answer that a fresher call has overtaken.
- `src/infrastructure/utils/logger.ts`: supplies `debug`, used to log refresh failures.
- `src/modules/cart/components/SignedInCart.vue`: a neighbor in the dependency graph. The file's own text does not say how it is used there. The doc comment says to call it from a component's setup.
- `src/modules/cart/index.ts`: a graph neighbor. The file does not show how it is wired into the module.
- `src/modules/cart/tests/use-cart-focus-refresh.spec.ts`: the spec for this composable.

## Notes
- It must be called inside an active effect scope, such as a component's `setup`, because it uses `onScopeDispose`. Called outside one, the listeners are never removed.
- A focus event and a visibility change can fire together, such as when a tab is switched back to. Nothing here debounces them, so `refresh` may run twice. Any overlap is left to the store's `pollCart` rules.
- The file header points to `docs/modules/cart-guest.md` for background.
