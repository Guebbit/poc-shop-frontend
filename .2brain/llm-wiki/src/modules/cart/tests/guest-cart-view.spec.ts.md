---
source: src/modules/cart/tests/guest-cart-view.spec.ts
generated_at: 2026-12-14T11:02:49.561626+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/guest-cart-view.spec.ts

## Purpose
Vitest component spec for the guest (not-signed-in) cart page, `GuestCart.vue`. It mounts the component against a real router built from the enabled modules' routes, with the batched products read (`searchProducts`) stubbed. It covers pricing, totals, quantity steppers, sign-in redirect, clearing and removing lines, and the case where a product has disappeared (the line stays, marked unavailable).

## Key elements
- `vi.mock('@api', ...)`: keeps the real `@api` exports and replaces only `searchProducts` with a `vi.fn()`.
- `router`: memory-history router with `/:locale` and children from `collectModuleRoutes(enabledModules)`, so `Login` resolves as in the app.
- `aProduct(id, price)`: builds a `Product` (EUR, `NO_PRODUCT_ACTIONS`).
- `catalogAnswers(catalogue, gate?)`: makes `searchProducts` return only products whose ids were requested in `body.id`, wrapped via `contractResponse(schemas.SearchProductsResponse, ...)` and `asStub`. An optional `gate` delays the answer, or rejects to fail the read.
- `mountPage(lines, catalogue?, gate?)`: seeds `cart.guestLines`, installs the stub, mounts `GuestCart` with router, vuetify and i18n plugins, attached to `document.body`, and flushes promises. It returns `{ cart, wrapper }`.
- `beforeEach` / `afterEach`: clear localStorage, create a fresh Pinia, clear mocks, load the `en` locale and navigate to `/en/cart`. Afterwards it unmounts and empties the body.
- Test groups, selected by `data-test` attributes:
  - **Empty cart**: shows "Your cart is empty" and makes no server call.
  - **With lines**: one batched request (`{ id, page: 1, pageSize: n }`), per-line prices, thumbnail → image → placeholder image (`/images/no-image-placeholder.svg`) fallback, total shown only when every line is priced, line and unit counts in the summary, and no checkout button ("Sign in to check out").
  - **Signing in**: the link goes to `/en/login?continue=/en/cart`.
  - **Changing lines**: increase and decrease update `guestLines`. Decrease is disabled at 1, increase is disabled at `MAX_GUEST_LINE_QUANTITY`, and the icon buttons have product-named `aria-label`s. Removing the last line brings back the empty state.
  - **Clearing**: confirms through `useDialogStore().confirm`. It empties the cart on yes and keeps it on no. Two quick clicks ask only once.
  - **Product no longer there**: the line is kept and marked unavailable with a Remove button, and the other lines are untouched. The rest of this group is not visible.

## Relationships
- `src/modules/cart/components/GuestCart.vue`: the component under test.
- `src/modules/cart/store.ts`: `useCartStore` supplies `guestLines`, which the tests seed and assert on.
- `src/modules/cart/domain/index.ts`: supplies `MAX_GUEST_LINE_QUANTITY` for the upper-bound test.
- `tests/support/unit/axe.ts`: `axeViolations` is imported for accessibility checks.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time so module routes and registry are in place.
- `tests/support/stub.ts` (`asStub`) and `tests/support/unit/orval-fixture-schema.ts` (`contractResponse`): build a typed, schema-valid stubbed API response.
- `src/modules/cart/tests/guest-cart.property.spec.ts`: a sibling spec for the same guest cart. This file has no direct imports from it.
- `tests/e2e/specs/journeys/cu18-the-wishlist-from-both-doors.cy.ts`: an e2e journey in the same area. There is no direct code link from this file.

## Notes
- Prices are asserted with the `€` symbol under the `en` locale.
- Dialog confirmation is spied on per test, after mounting.
- A never-resolving `gate` is used to simulate a line that has no price yet.
