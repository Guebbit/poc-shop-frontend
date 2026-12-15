---
source: src/modules/cart/tests/module-badge-account-switch.spec.ts
generated_at: 2026-12-14T11:03:59.094422+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/module-badge-account-switch.spec.ts

## Purpose
A Vitest spec covering the cart badge's session watch in `module.ts` when a different account takes over the tab without a sign-out in between. The store empties itself for the previous person (`useResetOnViewerChange`), so the badge has to be refilled for the new viewer. Otherwise the header shows an empty cart to someone who has items, and a guest cart left on the device is not merged.

## Key elements
- `beforeEach` — clears `sessionStorage` and installs a fresh Pinia with `setActivePinia(createPinia())`.
- Test "is seeded for, like any session that appears":
  - Spies on `useCartStore().seedAfterSignIn` and mocks it to resolve `undefined`.
  - Sets `session.viewer` to a stub with id `a`, calls `signInForTest()`, then activates the badge by running `cartModule.navigation?.[0]?.badge?.()` inside an `effectScope()`.
  - After `nextTick`, it expects `seed` to have been called once.
  - It then switches `session.viewer` to a stub with id `b`, calls `signInForTest()` again and awaits `nextTick`. It expects `seed` to have been called twice.

## Relationships
- `src/modules/cart/module.ts` — default export `cartModule`. The test calls the first navigation entry's `badge()` to start the session watch under test.
- `src/modules/cart/store.ts` — provides `useCartStore`. Its `seedAfterSignIn` action is spied on and mocked.
- `tests/support/stub.ts` — `asStub` builds a partial `SessionViewer` object for the test.
- `tests/support/unit/fake-session.ts` — `signInForTest()` simulates a sign-in on the session.

## Notes
- The test overwrites `viewer` and calls `signInForTest()` again, without any sign-out step. That models the takeover scenario.
- The session store (`useSessionStore`, `SessionViewer`) comes from `@/infrastructure/session.ts`, and the test sets `viewer` on it directly.
- The watch is started via `effectScope().run(...)`, so the badge getter's reactive effects need a scope outside a component.
- The `seedAfterSignIn` call count is the only assertion. The test does not check cart contents or the guest-cart merge itself.
