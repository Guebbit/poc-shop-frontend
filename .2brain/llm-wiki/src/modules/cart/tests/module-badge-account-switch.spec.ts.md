---
source: src/modules/cart/tests/module-badge-account-switch.spec.ts
source_sha256: bb71e7a2658182a7387731404ea861cda5de80cbac48e71ad1c20a7550e27bf1
context_sha256: 44e32383f44deca8873e1f51d3917505498ba2a65bf6b05e54243ea2fe33f436
generated_at: 2026-12-19T11:23:29.433565+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/module-badge-account-switch.spec.ts

## Purpose
A Vitest spec for the cart module's badge session watch. It covers the case where a different account takes over the tab with no sign-out in between. The store empties itself for the previous person (`useResetOnViewerChange`). The badge must then be seeded for the new viewer. Otherwise the header shows an empty cart to someone who has items, and a guest cart left on the device is not merged.

## Key elements
- `beforeEach`: clears `sessionStorage` and installs a fresh Pinia with `setActivePinia(createPinia())`.
- `describe('another account taking the tab over')` with one test, "is seeded for, like any session that appears":
  - Spies on `useCartStore().seedAfterSignIn`, mocked to resolve `undefined`.
  - Sets the session viewer to account `a`, calls `signInForTest()`, and runs the cart module's first navigation entry's `badge()` inside an `effectScope`. After `nextTick`, it expects `seed` to have been called once.
  - Switches the viewer to account `b`, calls `signInForTest()` again, and awaits `nextTick`. It expects `seed` to have been called twice.

## Relationships
- `src/modules/cart/module.ts`: its default export (`cartModule`) is under test. The test calls the first navigation entry's `badge()` to start the badge's session watch.
- `src/modules/cart/store.ts`: `useCartStore` supplies the `seedAfterSignIn` action, which is spied on.
- `tests/support/stub.ts`: `asStub<SessionViewer>` builds partial viewer objects.
- `tests/support/unit/fake-session.ts`: `signInForTest()` simulates the sign-in.

## Notes
- `seedAfterSignIn` is mocked, so the test checks that seeding is triggered. It does not check the cart contents or the merge.
- The badge is invoked inside an `effectScope`, outside a component, so its watch is created without a component instance.
- Each viewer change is followed by `signInForTest()` and a `nextTick`. The assertions depend on the watcher flushing after that tick.
