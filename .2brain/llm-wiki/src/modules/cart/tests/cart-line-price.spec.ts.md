---
source: src/modules/cart/tests/cart-line-price.spec.ts
source_sha256: 0e18612378949f8ba21b4c09e2c8ab19549e222d9fa4f631f2f65e53b158f234
context_sha256: 3e9f854e57a12c7835c025c977a4a3d524f38a7c9f1b49f6f600c042f62da1e6
generated_at: 2026-12-14T10:54:28.435671+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-line-price.spec.ts

## Purpose
Vitest unit spec for the cart's line price display: unit price × quantity, in the resolved product's currency. Unlike `cart-view.spec.ts`, the products lookup runs for real here. Only `@api`'s `searchProducts` is mocked, because the price is exactly what that lookup resolves.

## Key elements
- `vi.mock('@api', ...)`: keeps the original `@api` exports and replaces `searchProducts`. The mock resolves a contract-shaped search response with one product (`p1`, "Widget", `9.99` GBP, `NO_PRODUCT_ACTIONS`).
- `CART`: a `CartResponse` fixture with one line (`p1`, quantity 3, `in_stock`) and an items total of `29.97` GBP, so the unit price and the line total are distinguishable.
- `mountCart()`: puts `CART` into the Pinia cart store, stubs `fetchCart` to resolve `CART`, and mounts `SignedInCart` with the router, Vuetify and i18n. `ShippingSelector`, `AddressPicker` and `PaymentMethodSelector` are stubbed. It resolves to the wrapper after `flushPromises()`.
- `beforeEach`: creates a fresh Pinia, clears mocks, loads the `en` locale, pushes `/en/cart` and waits for the router.
- Test "shows the unit price and the line total once the product resolves":
  - Asserts `searchProducts` is called with `{ id: ['p1'], page: 1, pageSize: 1 }`.
  - Asserts the `[data-test=cart-line-price]` text contains `£9.99` and `£29.97`.
- Test "shows nothing before the product has resolved": makes `searchProducts` return a never-resolving promise and asserts `[data-test=cart-line-price]` does not exist.

## Relationships
- `SignedInCart.vue`: the component under test, mounted directly.
- `store.ts`: `useCartStore` supplies the cart state, and `fetchCart` is spied on.
- `mount-cart-page.ts`: provides the shared `router` used for navigation and as a plugin.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to set up module wiring.
- `tests/support/unit/orval-fixture-schema.ts`: `contractResponse` builds the mocked search response.

## Notes
- The first test's comment says the batched read is sized to the batch (`pageSize` equals the number of ids) because the endpoint's default page is 10.
- The second test repeats the mount code from `mountCart()` inline. It does not reuse the helper, because it must set up the pending mock before mounting.
