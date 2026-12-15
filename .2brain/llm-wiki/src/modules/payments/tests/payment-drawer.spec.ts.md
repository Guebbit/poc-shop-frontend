---
source: src/modules/payments/tests/payment-drawer.spec.ts
source_sha256: 473e29fcd3e6f5af60ab0950d61ac199423fb959c019370b7217bf007de76006
context_sha256: 6aaa35f6d5e1ffe1ac670b126d99b4bda9a8caf71a26b0c88c0e40504ed792c7
generated_at: 2026-12-14T12:15:16.277152+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-drawer.spec.ts

## Purpose
Vitest spec for the `PaymentDrawer` component. It covers what a payments list row can't show (refunds, provider reference, card last4, disputes) and the actions the server permits, chiefly the refund. The refund is the existing endpoint, gated on `actions.refund` and confirmed first.

## Key elements
- **`router`**: a memory-history router built from the real module route tree (`collectModuleRoutes(enabledModules)` under `/:locale`), so the order link resolves.
- **`SETTLED_REFUND`**: a succeeded `Refund` record used when stubbing the store's refund answer.
- **`FULL`**: a `Payment` built with `aPayment`. It has `providerRef`, `cardLast4: '4242'`, `actions.refund: true`, and one failed refund (`r1`, `insufficient_funds`).
- **`mountDrawer(payment)`**: mounts `PaymentDrawer` open, with `router`, `vuetify` and `i18n` installed. `VNavigationDrawer` is stubbed as an `<aside>` because the test renders no `v-layout`.
- **`ended(status)`** and **`refused(status)`**: build a chargeback that ended `lost` or `won`. `refused` also builds a payment whose refund failed as `disputed`, with `settleRefundByHand` and `cancelRefund` offered for `r1`.
- **`beforeEach`**: sets a fresh Pinia, clears mocks, pushes `/en/sales/payments`, and loads the `en` locale.
- **Specs** (selected by `data-test` attributes):
  - Display: provider ref, card, refund amount, and failure reason ("Insufficient funds"). The provider ref line is absent when `providerRef` is undefined (a non-staff reader). A "Reversed by the provider on" line shows for reversed refunds. The dispute banner shows when disputes exist and is absent otherwise. A no-refunds message shows for a payment without refunds. A link goes to `/orders/o1/edit`.
  - Disputed-refund hints: after a lost chargeback, "Mark returned" is the primary (flat) button and "Cancel refund" is tonal. After a won chargeback the two swap, with a "refund the buyer by card" hint. No hint appears when the server offers neither button. No "won" hint appears when only "Mark returned" is offered.
  - Refund button: it shows only when `actions.refund` is true. After a confirmed click it calls `store.refundPayment` with `orderId: 'o1'`, emits `changed` with the re-read payment, and emits `update:modelValue(false)`. If the provider refuses (failed refund), `changed` is still emitted but the drawer stays open. A double click calls `confirm` and `refundPayment` once each. A declined confirmation does nothing (this last spec is cut off in the provided content).

## Relationships
- **`src/modules/payments/components/PaymentDrawer.vue`**: the component under test.
- **`src/modules/payments/store.ts`**: `usePaymentsStore().refundPayment` is spied on and mocked per spec.
- **`src/modules/payments/tests/payment-fixtures.ts`**: `aPayment` supplies the base `Payment`.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time to register modules before the route tree is collected.
- **`tests/support/unit/fixtures.ts`**: `aProblem` is imported. The visible portion doesn't use it.
- **Other imports**: `useDialogStore` (its `confirm` is mocked), `i18n` and `loadLocale` from `@/i18n`, `vuetify` from `@/ui/vuetify`, and `collectModuleRoutes` from `@/kernel/registry`. `enabledModules` comes from `@/modules`.

## Notes
- The refund flow is checked through the component's emitted events (`changed`, `update:modelValue`), not through DOM state.
- `FULL` has `displayStatus: 'refund_pending'` and `amountRefunded: '10.00'`.
- A doc comment above `SETTLED_REFUND` is a leftover duplicate ("A payment with everything the drawer can show") that describes `FULL`.
