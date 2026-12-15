---
source: src/modules/cart/tests/cart-route-view.spec.ts
generated_at: 2026-12-14T10:54:52.322347+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-route-view.spec.ts

## Purpose
Vitest spec for the cart route view (`Cart.vue`). It verifies the route's single decision: a guest sees the guest cart, a signed-in visitor sees the real cart. Both child screens are stubbed because each has its own spec, so only the choice of screen is tested.

## Key elements
- **`vi.mock('../components/SignedInCart.vue')`**: replaces the signed-in cart with a stub rendering `<div data-test="signed-in-cart" />`.
- **`vi.mock('../components/GuestCart.vue')`**: replaces the guest cart with a stub rendering `<div data-test="guest-cart-stub" />`.
- **`signIn()`**: local helper. It calls `signInForTest()` (sets the token) and then sets `session.viewer` to `{ id: 'u1', email: 'u1@example.com', role: 'customer' }`. Its comment says `isAuth` needs both the token and the identity.
- **`beforeEach`**: installs a fresh Pinia with `setActivePinia(createPinia())`.
- **Tests** (`describe('the cart route')`):
  - A guest sees the guest-cart stub and not the signed-in stub.
  - A signed-in visitor sees the signed-in stub and not the guest stub.
  - After mounting as a guest, calling `signIn()` and awaiting `nextTick()` swaps to the signed-in cart (reactivity check).

## Relationships
- **`src/modules/cart/views/Cart.vue`**: the component under test, mounted with `@vue/test-utils`.
- **`tests/support/unit/fake-session.ts`**: provides `signInForTest()`, used inside `signIn()` to simulate an authenticated session.

## Notes
- Signing in needs both steps in `signIn()`, the token via `signInForTest()` and the `viewer` on the store. Using only one leaves the visitor treated as a guest, according to the helper's comment.
- The stubs are matched by their `data-test` attributes, so the selectors must stay in sync with the mock templates.
- `signIn()` gets the session store via `useSessionStore()` (imported from `@/infrastructure/session.ts`), so it must run after the `beforeEach` Pinia setup.
