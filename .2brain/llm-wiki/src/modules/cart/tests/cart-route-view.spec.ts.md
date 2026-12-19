---
source: src/modules/cart/tests/cart-route-view.spec.ts
source_sha256: 6729051fb00c63ce10a54abd02a887ae4a77c71408d8d76d5f42e5f8a4fea7e0
context_sha256: c0dbba4f24567a17d077c26fa197aa9aa7cb62933632afa44442d350ba3ea992
generated_at: 2026-12-19T11:21:51.323568+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-route-view.spec.ts

## Purpose
Vitest spec for the cart route's single decision: a guest sees the guest cart, and a signed-in visitor sees the real cart. Both child screens are stubbed because each has its own spec. The tests only check which one is rendered.

## Key elements
- **Component mocks**: `vi.mock` replaces `src/modules/cart/components/SignedInCart.vue` with `<div data-test="signed-in-cart" />` and `src/modules/cart/components/GuestCart.vue` with `<div data-test="guest-cart-stub" />`.
- **`signIn()`**: local helper that gets `useSessionStore()`, calls `signInForTest()`, then sets `session.viewer` to a customer (`id: 'u1'`, `email: 'u1@example.com'`, `role: 'customer'`).
- **`beforeEach`**: installs a fresh Pinia with `setActivePinia(createPinia())`, so session state doesn't carry over between tests.
- **Tests** (`describe('the cart route')`):
  - A guest gets the guest cart stub and not the signed-in stub.
  - A signed-in visitor gets the signed-in stub and not the guest stub. `signIn()` runs before `mount`.
  - Mounting as a guest, then calling `signIn()` and awaiting `nextTick()`, swaps to the signed-in cart. This covers reactivity.

## Relationships
- **`src/modules/cart/views/Cart.vue`**: the component under test. It is mounted directly with no props, and its choice between the two stubbed children is what the assertions check.
- **`tests/support/unit/fake-session.ts`**: provides `signInForTest()`, which this spec uses to set up the session's signed-in state.

## Notes
- `signInForTest()` alone is not enough to sign in. `isAuth` needs both the token and the viewer, so `signIn()` also sets `session.viewer` on the session store.
- Assertions use `data-test` attributes from the stub templates, not real child markup.
- The fake-session helper is imported by relative path, while the session store uses the `@/` alias.
