---
source: src/modules/payments/tests/payments-list-view.spec.ts
source_sha256: 3252c63e5afe00417d7312045f9da02bfc59129c561c263bf5ccdffb0b462f1e
context_sha256: 6df411bd260772be4d50d7f1e93d4076ae720baed8f25d748399edb7d03d4a7f
generated_at: 2026-12-14T12:16:31.603460+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payments-list-view.spec.ts

## Purpose
Vitest spec for the staff payments page (`PaymentsList.vue`). It covers which tabs the page offers, how the active tab is synced with the URL `?tab=` query, how a row selection opens the payment drawer, and when the order-reference lookup appears and what it does. The tab bodies and drawer are replaced with marker stubs, because they have their own specs.

## Key elements
- **`router`**: a memory-history router. Its route tree is the real one: `/:locale` wrapping `collectModuleRoutes(enabledModules)`.
- **`STUBS`**: stub components for `PaymentsTable`, `AwaitingTransfersTable`, `RefundsTable`, `AttentionList`, `PaymentDrawer` and `OrderReferenceSearch`.
  - The table and list stubs render `data-test` markers (`all-body`, `awaiting-body`, `refunds-body`, `attention-body`).
  - The drawer stub exposes `modelValue` as `data-open` and `payment.id` as `data-id`.
- **`mountAt(url)`**: pushes the URL on the router, mounts `PaymentsList` with the router, vuetify and i18n plugins and the stubs, then flushes promises.
- **`beforeEach`**: sets a fresh Pinia and loads the `en` locale.
- **`describe('PaymentsList — the tabs')`**:
  - It checks the four tabs, in order: All, Awaiting transfer, Refunds, Needs attention.
  - It checks that the page opens on All by default.
  - It checks that `?tab=awaiting` selects that tab and that an unknown tab name falls back to All.
  - It checks that clicking a tab writes `query.tab`, and that choosing All leaves `query.tab` undefined.
- **`describe('PaymentsList — the drawer and the reference lookup')`**:
  - It checks that a `select` event from `PaymentsTable` or `AwaitingTransfersTable` opens the drawer on that payment.
  - It checks that `OrderReferenceSearch` is hidden by default and shown once the viewer has the `create Payment` tenant ability.
  - It checks that a `found` event from the lookup navigates to `/en/orders/<id>/edit`.

## Relationships
- **`src/modules/payments/views/PaymentsList.vue`**: the component under test.
- **`src/modules/payments/tests/payment-fixtures.ts`**: `aPayment({ id })` builds the payment objects emitted by the stubbed tables.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at import time so the module registry is wired before the route tree is built.
- **`tests/support/unit/mounted-vm.ts`**: `emitOn(component, event, payload)` fires events from the stubbed children.
- **`tests/support/unit/fake-session.ts`**: `signInForTest()` establishes a signed-in session. The spec then sets `viewer` and abilities directly on the session store.

## Notes
- The router is a single module-level instance shared by all tests. The current route carries over between tests, though each `mountAt` pushes a new URL.
- Some tests set up the session through `useSessionStore()` before `signInForTest()`. The session store is re-created by `setActivePinia(createPinia())` in `beforeEach`.
- The navigation test uses `vi.waitFor` because the redirect to the order edit page is asynchronous.
