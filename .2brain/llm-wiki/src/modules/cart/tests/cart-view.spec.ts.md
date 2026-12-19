---
source: src/modules/cart/tests/cart-view.spec.ts
source_sha256: 534a8a58df2eba23e53d55907f0a9b82f2ed7b597d7f9df8bb2b35b54183e0ad
context_sha256: 3f1d4dee2d4bc8c773d262c088f0e0fb241563fd5c56c22b302b76d0f4ae5a7d
generated_at: 2026-12-19T11:22:12.656589+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-view.spec.ts

## Purpose
A Vitest spec that mounts the real signed-in cart page (`SignedInCart.vue`) against a real memory-history router. It checks that the checkout screen handles the seven refusals documented in `docs/modules/cart-checkout.md` differently, instead of showing one generic toast. It uses the same template as `product-view.spec.ts`. The router is built over `collectModuleRoutes(enabledModules)`, the store's own fetches are stubbed, and the cart is seeded straight into the store.

## Key elements
- **`wireModulesIntoCore()`**: runs at module load to wire the modules into the core.
- **`vi.mock` of `keepalive.ts`**: replaces `sendKeepalive` with a spy. The tests assert what the page hands it on `pagehide`.
- **`vi.mock` of `@api`**: wraps only `checkout` in `vi.fn(actual.checkout)`, so it calls through unless a test overrides it. The in-flight-guard test needs it to get a genuinely pending API call. Other cases spy on the store's own `checkout` instead.
- **`A_CART`**: the shared non-empty `CartResponse` fixture. It has one line (`p1`, quantity 2), a 20.00 EUR total, and `standard` and `pickup` shipping options.
- **`LINE_STOCK`**: stock answers by situation: `in-stock`, `short`, `sold-out`, `preorder`, `ships-later`.
- **`heldWith(items)`**: builds an `A_CART` variant from `[productId, quantity, situation]` tuples. It derives `canIncrease` and `checkoutable` the way the server would.
- **`checkoutRejection(status, code, details?)`**: builds a reject-envelope-shaped rejection, matching what `classifyCheckoutError` reads.
- **`noticeSignals`, `NoticeStub`**: a stand-in for a module's contribution to the `cart-notices` slot. It records each `refreshSignal` value the cart raises.
- **`mountCart({ report, held, attach, products })`**: the main helper.
  - It seeds `cart.cart` and `cart.mergeReport`, mocks `fetchCart`, `setShippingMethod` and `clearCart`, and spies on `checkout`.
  - It seeds the products store.
  - It mounts `SignedInCart` with the router, Vuetify, i18n, the `SLOTS_KEY` provide, and stubs for `ShippingSelector`, `AddressPicker` and `PaymentMethodSelector`.
  - It resolves `{ wrapper, checkoutSpy, clearSpy, cart }` after `flushPromises`.
  - `attach` attaches to the document for axe layout checks.
- **`ShippingSelectorStub`**: emits `pickup` and `requiresAddress: false` on mount, so the checkout button is enabled for every case.
- **Lifecycle hooks**:
  - `beforeAll` preloads the lazy order route component through the router.
  - `afterAll` flushes and then awaits `vi.dynamicImportSettled()`.
  - `beforeEach` clears `sessionStorage` and mocks, creates a fresh Pinia, signs in viewer `u1`, loads the `en` locale, and navigates to `/en/cart`.
- **`pictureOf(product)`**: returns the `src` of the cart line's lazy image. The `describe('a line’s picture')` block uses it.

## Relationships
- **`src/modules/cart/components/SignedInCart.vue`**: the component under test. Its `checkout` is destructured from the store at setup time.
- **`src/modules/cart/store.ts`**: `useCartStore` supplies the state and methods that are seeded and spied on.
- **`src/modules/cart/composables/use-checkout-draft.ts`**: imports `readCheckoutDraft` and `writeCheckoutDraft`.
- **`src/modules/cart/domain/index.ts`**: imports the `MergeReportLine` type.
- **`src/modules/cart/tests/mount-cart-page.ts`**: supplies the shared `router` and `AddressPickerStub`.
- **`src/modules/products/tests/products-store.ts`**: supplies `seedProducts` and `spyOnProductReads`.
- **`tests/support/unit/*`**:
  - `axe.ts`: `axeViolations`.
  - `fake-session.ts`: `signInForTest`.
  - `mounted-vm.ts`: `emitOn` and `nextRenderTick`.
  - `wire-modules.ts`: `wireModulesIntoCore`.
- **`tests/support/stub.ts`**: provides `asStub`, used to fake the session viewer.
- **Other cart specs** (`guest-cart.property.spec.ts`, `merge-report-alert.spec.ts`) sit next to this file in `tests/`. The visible portion doesn't show any direct interaction with them.

## Notes
- Spy on `cart.checkout` **before** mounting. `SignedInCart.vue` captures it at setup (`const { ..., checkout: placeOrder } = useCartStore()`), so a spy installed after mount never reaches the component. The same applies to `clearCart`. Cases should configure the mock that `mountCart` returns and never re-spy the store.
- `cart.loading` is real, TanStack-tracked state. Only a genuinely pending `@api` call can make it true, which is why `@api.checkout` is wrapped.
- `setShippingMethod` is stubbed here. The real `PUT /cart/shipping-method` round trip is covered in `store.spec.ts`.
- The `ShippingSelectorStub` is a top-level `defineComponent` because TypeScript-ESLint can't resolve `this.$emit` when the component is nested inside `mount()`'s options.
