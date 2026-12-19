---
source: src/modules/cart/composables/use-checkout-refusals.ts
source_sha256: 8b4a6cc1a1423c21f305e03808fb933ea0c2798387adc6ea7945900e5e6b261b
context_sha256: 2513b861c51518e90d1c2f314d83d9d7c7a37f9103ed3307a215db06b6b693ed
generated_at: 2026-12-19T11:20:30.655909+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-checkout-refusals.ts

## Purpose
A Vue composable for the cart page that reacts to a refused checkout. It takes the rejection from `cartStore.checkout()`, classifies it with `classifyCheckoutError`, and maps each verdict kind to a reaction: a toast, inline lines, a cart refetch, or a navigation. It also owns the state those reactions leave on screen. The module doc points to `docs/modules/cart-checkout.md` for what each refusal means.

## Key elements
- **`useCheckoutRefusals(hooks)`**: the main export. It returns `{ insufficientStockLines, unavailableLines, openOrderIds, holdSignal, checkoutError, resetRefusals, handleRefusal }`.
- **`CheckoutRefusalHooks`**: the page-supplied hooks. It has one member, `onShippingMethodRefused`, which makes the page reopen its shipping picker.
- **`handleRefusal(error)`**: classifies the error and runs `react`. It always returns a `Promise<void>`.
- **`resetRefusals()`**: empties the three inline lists and clears `checkoutError`. It is meant to run before the next attempt.
- **State refs**:
  - `insufficientStockLines` is filled by the insufficient-stock refusal.
  - `unavailableLines` is filled by the product-unavailable refusal.
  - `openOrderIds` is filled by the open-order-limit refusal.
  - `holdSignal` is a counter incremented on a purchase-hold refusal, so the hold banner re-reads the buyer's record.
  - `checkoutError` is the checkout button's blocked message, from `useBlockingError`.
- **`react(verdict, error)`** (internal): one exhaustive `switch` over `verdict.kind`. The `default` branch uses `satisfies never`, so a new verdict kind fails to compile until it has a case.
  - Refetch cases (toast, then refetch): `cart-changed`, `cart-empty`, `in-flight`.
  - Toast only: `total-changed`, `address-not-found`, `billing-address-required`, `ship-to-country-not-supported`.
  - Toast plus inline list or signal: `insufficient-stock`, `product-unavailable`, `open-order-limit`, `purchase-hold`.
  - `shipping-method-weight`: calls the page hook, then toasts.
  - `tax-rate-missing`: toasts the product titles, or a generic sentence when no lines are named.
  - `server-error`: goes to `reactToServerError`.
  - `other`: reports the error through `reportCheckoutError`.
- **`reactToServerError`** (internal): after a bare 500, it checks `cartItems`. A non-empty cart means nothing was written, so the error goes to `reportCheckoutError`. An empty cart means the order was written, so it toasts `order-placed-after-error` and pushes to `OrdersList`, falling back to `Home`.
- **`refetchCart` / `toastAndRefetch`** (internal): call `fetchCart`. A failed refetch is reported through `reportCheckoutError`, which blocks the button in place.
- **`totalChangedMessage`** (internal): formats the old and new totals with `formatCurrency`. It falls back to a generic message if either amount is missing.

## Relationships
- **`src/modules/cart/domain/index.ts`, `checkout-errors.ts`, `expected-total.ts`**: the domain barrel provides `classifyCheckoutError`, the `CheckoutErrorVerdict` union, `CheckoutShortfallLine`, `UnavailableCartLine`, and `ExpectedTotal`.
- **`src/modules/cart/store.ts`**: `useCartStore` supplies `fetchCart` and the reactive `cartItems`. The `total-changed` case relies on the store having already refetched the cart.
- **`src/modules/cart/components/SignedInCart.vue`**: the cart page component that consumes this composable. It supplies the shipping-picker hook and shows the returned state.
- **`src/modules/cart/index.ts`**: sits in the same module graph as this file.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but this file does not use a logger directly.
- **`tests/cross-cutting/module-map.spec.ts`**: a cross-cutting test over the module structure.
- **External helpers**: `useBlockingError`, `formatCurrency`, `linkIfRouted`, `routerLinkI18n`, and `useNotificationsStore` from `@guebbit/vue-toolkit`. It also uses vue-router and vue-i18n.

## Notes
- The `server-error` case depends on the store having refetched the cart after the 500. Its empty-vs-full check is how it tells a written order from a lost one.
- The navigation after a written order is fire-and-forget (`void router.push`), so a navigation failure does not become a checkout error. Failures go to `router.onError`.
- `total-changed` leaves the checkout button live. The next press confirms the new total.
- `shipping-method-weight` handles the case where the client's basket weight is only advisory and the server's check is the enforced one.
- Handlers that refetch return a promise, and the others return `void`. `handleRefusal` wraps either in `Promise.resolve`.
