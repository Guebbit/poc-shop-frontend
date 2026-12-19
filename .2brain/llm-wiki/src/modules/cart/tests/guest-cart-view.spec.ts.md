---
source: src/modules/cart/tests/guest-cart-view.spec.ts
source_sha256: 6baa17d14ce87fbf5976b141e412896ea1973b9acd498f7c09f51e4d48e2ab85
context_sha256: e31144a2ae4e01d47794853d14033c8de85ddca3c40b5fb771c5a808045fd698
generated_at: 2026-12-19T11:23:19.608158+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart-view.spec.ts

## Purpose
Vitest component spec for the guest cart page (`GuestCart.vue`). It covers what a guest sees and can do: lines priced by one batched product read, quantity steppers that edit a browser-held list, a sign-in link that returns to the cart, and how a product that has gone from the catalogue is shown (the line stays, marked). The component is mounted against a real router, with the products read stubbed.

## Key elements
- **`router`**: a memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`. The `Login` route resolves as it does in the app, so the `continue` link can be checked.
- **`aProduct(id, price)`**: builds a EUR `Product` fixture using `NO_PRODUCT_ACTIONS`.
- **`catalogAnswers(catalogue, gate?)`**: makes the mocked `searchProducts` return only the catalogue items whose ids were requested. The response is built with `contractResponse(schemas.SearchProductsResponse, …)` and cast with `asStub`. An optional `gate` delays the answer or makes it fail.
- **`mountPage(lines, catalogue?, gate?)`**: sets `cart.guestLines`, stubs the read, mounts `GuestCart` with the router, vuetify and i18n plugins, flushes promises, and returns `{ cart, wrapper }`. The catalogue defaults to a 10.00 product for every line.
- **`beforeEach` / `afterEach`**: reset localStorage, create a fresh Pinia, clear mocks, load the `en` locale and navigate to `/en/cart`. After each test, the wrapper is unmounted and `document.body` is emptied.
- **Test groups** (the file is truncated here, so later groups, including the missing-product cases, are not covered):
  - Empty cart: shows "Your cart is empty" and makes no server call.
  - Cart with lines:
    - One batched request, `{ id: [...], page: 1, pageSize: n }`, prices each line.
    - Thumbnail, then full image, then placeholder fallback.
    - The total appears only once every line is priced.
    - The summary counts distinct lines and units.
    - No checkout control is shown; the intro says to sign in to check out.
  - Sign-in: the link goes to `/en/login?continue=/en/cart`.
  - Changing lines:
    - Steppers update `guestLines`.
    - Decrease is disabled at 1.
    - Increase is disabled at `MAX_GUEST_LINE_QUANTITY`.
    - The icon buttons carry product-named `aria-label`s.
    - Removing the last line brings back the empty state.
  - Clearing: it asks via `useDialogStore().confirm`, clears on yes, keeps the lines on no, and asks only once if the button is pressed twice.
  - A product that is no longer there: the line is kept and marked unavailable, with a Remove button.

## Relationships
- **`src/modules/cart/components/GuestCart.vue`**: the component under test, found through `data-test` hooks.
- **`src/modules/cart/domain/index.ts`**: provides `MAX_GUEST_LINE_QUANTITY` for the upper-bound test.
- **`src/modules/cart/store.ts`**: `useCartStore` supplies `guestLines`, which the tests seed and assert on.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load, before the mocks and router.
- **`tests/support/stub.ts`**: `asStub` casts the fake response.
- **`tests/support/unit/orval-fixture-schema.ts`**: `contractResponse` builds a response that matches the API schema.
- **`tests/support/unit/axe.ts`**: `axeViolations` is imported, so an accessibility check is presumably part of the file. The visible portion doesn't use it.
- **`src/modules/cart/tests/guest-cart.property.spec.ts`** and **`tests/e2e/specs/journeys/cu18-the-wishlist-from-both-doors.cy.ts`**: neighbours in the graph. This file shows no direct interaction with either.

## Notes
- `@api` is partially mocked: the real module is spread and only `searchProducts` is replaced with `vi.fn()`.
- Assertions are English strings (`€20.00`, "Your cart is empty"), so they depend on `loadLocale('en')` in `beforeEach`.
- The test "shows no total while a line has no price yet" uses a gate promise that never resolves to keep the read pending.
- `useDialogStore().confirm` is spied on per test, not globally mocked.
