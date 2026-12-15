---
source: src/modules/cart/composables/use-checkout-refusals.ts
source_sha256: 109c2cc21d84c9d1325fa632673882476de220c9116fa2f5a68986e90f60a71e
context_sha256: 2513b861c51518e90d1c2f314d83d9d7c7a37f9103ed3307a215db06b6b693ed
generated_at: 2026-12-14T10:49:34.316852+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-checkout-refusals.ts

## Purpose
A Vue composable for the cart page that reacts to a refused checkout. It takes the verdict from `classifyCheckoutError` and maps each verdict kind to a reaction through one exhaustive switch. The reactions are a toast, inline lines, a cart refetch, or a navigation. It also owns the refusal state those reactions leave on screen. The module header points to `docs/modules/cart-checkout.md` for what each refusal means.

## Key elements
- `useCheckoutRefusals(hooks)` is the exported composable. It returns `insufficientStockLines`, `unavailableLines`, `openOrderIds`, `holdSignal`, `checkoutError`, `resetRefusals` and `handleRefusal`.
- `CheckoutRefusalHooks` is the page-supplied hook interface. Its single member, `onShippingMethodRefused`, lets the page reopen its shipping picker.
- `handleRefusal(error)` classifies the rejection, runs the reaction and returns a promise that settles once any refetch is done.
- `resetRefusals()` clears the three inline lists and the blocking error before the next attempt.
- `react(verdict, error)` is the internal exhaustive switch. Its `default` branch uses `satisfies never`, so a new `CheckoutErrorVerdict` kind fails type-checking until it has a case.
- State refs:
  - `insufficientStockLines` is set by `insufficient-stock`.
  - `unavailableLines` is set by `product-unavailable`.
  - `openOrderIds` is set by `open-order-limit`.
  - `holdSignal` is a counter incremented on `purchase-hold`, so the hold banner re-reads the buyer's record.
  - `checkoutError` comes from `useBlockingError` and holds the checkout button's blocked state.
- Internal helpers:
  - `formatAmount` formats an `ExpectedTotal` with `formatCurrency`.
  - `totalChangedMessage` falls back to a generic message when either amount is missing.
  - `refetchCart` calls `fetchCart` and reports a failed read through `reportCheckoutError`.
  - `toastAndRefetch` toasts a message and then refetches.
  - `reactToServerError` handles a bare 500.

## Reactions by verdict kind
- Toast and refetch: `cart-changed`, `cart-empty`, `in-flight`.
- Toast only: `total-changed`, `address-not-found`, `billing-address-required`, `ship-to-country-not-supported`.
- Toast and inline list: `insufficient-stock`, `product-unavailable`, `open-order-limit`.
- Toast and page hook: `shipping-method-weight` calls `hooks.onShippingMethodRefused()`.
- Toast and signal: `purchase-hold` bumps `holdSignal`.
- Server error: `server-error` goes to `reactToServerError`.
- Report on the checkout button: `other` calls `reportCheckoutError(error)`.

## Relationships
- `../store` (`src/modules/cart/store.ts`): provides `fetchCart` and the reactive `cartItems`. `cartItems` is read after a 500 to tell a written order from a lost one. The `total-changed` comment says the store has already refetched the cart before the page reacts.
- `../domain` (`src/modules/cart/domain/index.ts`): provides `classifyCheckoutError` and the types `CheckoutErrorVerdict`, `CheckoutShortfallLine`, `ExpectedTotal` and `UnavailableCartLine`. The verdict types come from `checkout-errors.ts` and `expected-total.ts` behind that barrel.
- `SignedInCart.vue` is a neighbor in the graph. The composable's page-owned hook (`onShippingMethodRefused`), its `holdSignal` and its inline lists describe the cart page it serves. This file does not import it.
- `src/infrastructure/utils/logger.ts` is listed as a neighbor, but this file does not use it.
- Other imports: `useBlockingError` and `formatCurrency` from infrastructure utils, `linkIfRouted`, `routerLinkI18n`, vue-router, vue-i18n, pinia's `storeToRefs`, and `useNotificationsStore` from `@guebbit/vue-toolkit` for toasts.
- `src/modules/cart/index.ts` and `tests/cross-cutting/module-map.spec.ts` are graph neighbors only, with no visible interaction in this file.

## Notes
- A 500 is ambiguous. After it, an empty `cartItems` means the order was written. The composable then toasts `cart-page.order-placed-after-error` and navigates to `OrdersList`, falling back to `Home`. A non-empty cart is reported as a checkout error.
- That navigation is fire-and-forget (`void router.push`), so a `NavigationFailure` cannot turn a written order into an error. Failed navigations go to `router.onError`.
- `react` returns a promise only when it refetches. `handleRefusal` wraps the result in `Promise.resolve`.
- `refetchCart` swallows its rejection into `checkoutError`, so the returned promise never rejects.
- The `total-changed` case leaves the checkout button live. The next press confirms the new total.
- `resetRefusals` does not reset `holdSignal`.
