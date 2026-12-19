---
source: src/modules/cart/tests/module-badge.spec.ts
source_sha256: e5086a8a579bc2eb4d27c56dc10c7850980b64aa8d6bcfde5e0a047a957b20e8
context_sha256: 76e257d731078426a5380c043283ab1c2b6235e3e3af73d27a485e6299008bc7
generated_at: 2026-12-19T11:23:40.377173+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/module-badge.spec.ts

## Purpose
Vitest spec for the cart module's navigation badge setup, which watches the session. It checks two behaviors. A checkout draft is discarded when the signed-in visitor logs out. The draft survives a page reload, where the session starts signed out and is restored shortly after. It also checks that the badge seeds the cart once for a signed-in session.

## Key elements
- `wireBadge()` takes the first entry of `cartModule.navigation` and runs its `badge()` setup inside a fresh `effectScope`, as the shell does.
- `signIn()` sets a stub `SessionViewer` (`u1`, `u1@example.com`) on `useSessionStore()` and calls `signInForTest()`.
- `beforeEach` clears `sessionStorage`, activates a new Pinia, and spies on `useCartStore().seedAfterSignIn` with a resolved mock.
- Describe block "the cart badge watching the session":
  - Logout test: sign in, wire the badge, write the draft `{ notes: 'Ring twice' }` for `u1`, then call `signOutForTest()`. After `nextTick`, `readCheckoutDraft('u1')` equals `{ notes: '' }`.
  - Reload test: write the draft and wire the badge while signed out, then sign in. After `nextTick`, the draft is still `{ notes: 'Ring twice' }`.
- Describe block "the cart badge seeding itself for a signed-in session": after sign-in and wiring, `seedAfterSignIn` has been called exactly once.

## Relationships
- `src/modules/cart/module.ts`: provides `cartModule`, whose `navigation[0].badge` is the code under test.
- `src/modules/cart/store.ts`: `useCartStore` supplies `seedAfterSignIn`, which is spied on and mocked.
- `src/modules/cart/composables/use-checkout-draft.ts`: `writeCheckoutDraft` and `readCheckoutDraft` set up and check the draft.
- `tests/support/stub.ts`: `asStub` casts the stub viewer to `SessionViewer`.
- `tests/support/unit/fake-session.ts`: `signInForTest` and `signOutForTest` flip the fake session state.

## Notes
- The assertions run after `await nextTick()` so the badge's session watcher can fire.
- `signIn()` sets `session.viewer` and also calls `signInForTest()`, so both are part of the sign-in setup.
- The `beforeEach` spy is mocked again inside the seeding test, and that test asserts on its own spy.
