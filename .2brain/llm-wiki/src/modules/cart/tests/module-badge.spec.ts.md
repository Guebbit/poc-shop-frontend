---
source: src/modules/cart/tests/module-badge.spec.ts
generated_at: 2026-12-14T11:04:11.036326+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/module-badge.spec.ts

## Purpose
Vitest spec for the cart module's navigation badge setup, which watches the session. It checks two behaviors: a checkout draft is dropped when the signed-in visitor logs out, but kept across a reload (which starts signed out and is restored shortly after). It also checks that the cart is seeded once for a signed-in session.

## Key elements
- `wireBadge()`: takes `cartModule.navigation?.[0]` and runs its `badge?.()` setup inside a fresh `effectScope()`, as the shell would.
- `signIn()`: sets `useSessionStore().viewer` to a stub `SessionViewer` (`id: 'u1'`) and calls `signInForTest()`.
- `beforeEach`: clears `sessionStorage`, installs a fresh Pinia, and spies on `useCartStore().seedAfterSignIn` with a resolved mock.
- Test "drops the checkout draft when the signed-in visitor logs out": signs in, wires the badge, writes a draft, signs out, then after `nextTick` expects `readCheckoutDraft('u1')` to equal `{ notes: '' }`.
- Test "keeps the draft through a reload…": writes a draft and wires the badge while signed out, then signs in. After `nextTick` the draft is still `{ notes: 'Ring twice' }`.
- Test "seeds for a signed-in session": signs in, wires the badge, and expects the `seedAfterSignIn` spy to be called exactly once.

## Relationships
- `src/modules/cart/module.ts`: the default export `cartModule` supplies the `navigation[0].badge` setup under test.
- `src/modules/cart/store.ts`: `useCartStore` provides `seedAfterSignIn`, which is mocked and asserted on.
- `src/modules/cart/composables/use-checkout-draft.ts`: `writeCheckoutDraft` and `readCheckoutDraft` set up and verify the per-user draft state.
- `tests/support/stub.ts`: `asStub` builds the typed stub viewer.
- `tests/support/unit/fake-session.ts`: `signInForTest` and `signOutForTest` simulate session transitions.

## Notes
- Assertions wait on `nextTick()` so the session watcher has time to run.
- The "keeps the draft" test calls `wireBadge()` before `signIn()`. This ordering is what simulates a reload (signed out first, session restored later).
- The seeding test re-spies `seedAfterSignIn` locally to get a handle on the spy, even though `beforeEach` already mocks it.
- `useSessionStore` and the `SessionViewer` type come from `@/infrastructure/session.ts`, which the spec uses to set the viewer directly.
