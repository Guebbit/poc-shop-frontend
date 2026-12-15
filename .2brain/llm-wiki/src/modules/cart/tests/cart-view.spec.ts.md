---
source: src/modules/cart/tests/cart-view.spec.ts
source_sha256: 4923208a1eaab6f22415903d8454142e0bb992a6c84ecc56f6bacb4dbecade83
context_sha256: 3f1d4dee2d4bc8c773d262c088f0e0fb241563fd5c56c22b302b76d0f4ae5a7d
generated_at: 2026-12-14T10:56:13.666429+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-view.spec.ts

## Purpose
Vitest spec that mounts the real signed-in cart page (`SignedInCart.vue`) against a real memory-history router and checks that checkout answers each of the seven refusals documented in `docs/modules/cart-checkout.md` distinctly, rather than showing one generic toast. It follows the same template as `product-view.spec.ts`: a real router over the enabled modules' routes, stubbed store fetches, and a cart seeded directly into the store.

## Key elements
- **`wireModulesIntoCore()`**: called at the top level to wire the modules into the core before any test runs.
- **`vi.mock` of `@/infrastructure/http/keepalive.ts`**: stubs `sendKeepalive`, so tests can assert what the page hands it on `pagehide`.
- **`vi.mock` of `@api`**: wraps `checkout` in `vi.fn(actual.checkout)`, which calls the real implementation unless a test overrides it. It exists for the in-flight-guard test, which needs a genuinely pending API call. Other cases spy on the store's own `checkout`.
- **`A_CART`**: the shared non-empty `CartResponse` (one line `p1` × 2, EUR, `standard` and `pickup` shipping options).
- **`LINE_STOCK` and `heldWith(items)`**: stock situations (`in-stock`, `short`, `sold-out`, `preorder`, `ships-later`) and a builder that derives `canIncrease` and `checkoutable` from `[productId, quantity, situation]` tuples.
- **`checkoutRejection(status, code, details?)`**: builds a reject-envelope-shaped error in the form `classifyCheckoutError` reads.
- **`mountCart({ report, held, attach, products })`**: the main helper.
  - It seeds the cart store (`cart`, `mergeReport`) and stubs `fetchCart` and `setShippingMethod`.
  - It spies on `checkout` and `clearCart` before mounting, because the component destructures them at setup.
  - It seeds products and mounts `SignedInCart` with the router, vuetify and i18n.
  - It provides a `cart-notices` slot via `SLOTS_KEY`, stubs `ShippingSelector`, `AddressPicker` and `PaymentMethodSelector`, and resolves with `{ wrapper, checkoutSpy, clearSpy, cart }`.
  - `attach: true` attaches to the document for axe checks.
- **`NoticeStub` / `noticeSignals`**: a stand-in notice component that records each `refreshSignal` value the cart raises.
- **`ShippingSelectorStub`**: emits `pickup` and `requiresAddress: false` on mount, which enables the checkout button.
- **`pictureOf(product)`**: returns the `src` of the cart line's image.
- **Lifecycle hooks**:
  - `beforeAll` preloads the lazily loaded order route components.
  - `afterAll` flushes and then awaits `vi.dynamicImportSettled()`.
  - `beforeEach` clears session storage and mocks, creates a fresh Pinia, signs in viewer `u1`, loads the `en` locale and navigates to `/en/cart`.
- **`describe('a line’s picture')`**: the visible cases check that the small picture is used, and that the full picture is used when there is no small one. The rest of the file is not shown here.

## Relationships
- **`src/modules/cart/components/SignedInCart.vue`**: the component under test.
- **`src/modules/cart/store.ts`**: `useCartStore` is seeded and spied on (`fetchCart`, `setShippingMethod`, `checkout`, `clearCart`).
- **`src/modules/cart/domain/index.ts`**: supplies the `MergeReportLine` type for the merge-report fixture. `src/modules/cart/domain/merge-report.ts` and `src/modules/cart/tests/merge-report-alert.spec.ts` are neighbors, but only the type import is visible here.
- **`src/modules/cart/composables/use-checkout-draft.ts`**: `readCheckoutDraft` and `writeCheckoutDraft` are imported.
- **`src/modules/cart/tests/mount-cart-page.ts`**: provides the shared `router` and `AddressPickerStub`.
- **`src/modules/products/tests/products-store.ts`**: `seedProducts` and `spyOnProductReads` populate the products store that cart lines join to.
- **`tests/support/*`**:
  - `tests/support/unit/wire-modules.ts` provides `wireModulesIntoCore`.
  - `tests/support/unit/fake-session.ts` provides `signInForTest`.
  - `tests/support/unit/mounted-vm.ts` provides `emitOn` and `nextRenderTick`.
  - `tests/support/unit/axe.ts` provides `axeViolations`.
  - `tests/support/stub.ts` provides `asStub`.
- `src/modules/cart/tests/guest-cart.property.spec.ts` and the `tests/e2e/specs/journeys/ac7-delete-account-with-open-orders.cy.ts` e2e journey are graph neighbors, but no interaction with them is visible in the shown content.

## Notes
- Spies on store methods that the component captures at setup (`checkout`, `clearCart`) must be installed before mounting. Re-spying afterward has no effect on the component's captured reference.
- The order-page route component is preloaded through the router rather than imported from `orders`. This avoids a pending dynamic import when the environment is torn down.
- `cart.loading` is real TanStack-tracked state, so only a genuinely pending API call can make it true. This is why the `@api` `checkout` wrapper exists.
