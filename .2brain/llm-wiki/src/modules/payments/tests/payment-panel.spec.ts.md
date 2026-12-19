---
source: src/modules/payments/tests/payment-panel.spec.ts
source_sha256: 50ccf0ee6938b3d76027e3d18782ae716f1060776f68e3b782a3a5aae77a90b8
context_sha256: 3917fead3b99444be03361ec22589fa89b05210e29f407783c856d2cab5c2f3e
generated_at: 2026-12-19T11:37:30.544469+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-panel.spec.ts

## Purpose
Vitest spec for the `PaymentPanel` component. It mounts the real panel and spies on the payments store's own methods (the same pattern as `record-offline-payment-form.spec.ts`). It covers only what the panel itself renders. The PSP sequence is tested at the store level.

## Key elements
- `mountPanel(props, offered)` mounts `PaymentPanel` with the vuetify and i18n plugins. Default props are `orderId: 'order-1'` and `orderPayable: true`. It sets `store.methods` to `offered`, which defaults to `[{ id: 'card' }]`. It stubs `fetchPaymentForOrder` and `fetchMethods` with `vi.spyOn`, then returns `{ store, wrapper }`.
- `handPaidSucceededPayment` is an `aPayment` fixture: manual provider, `bank_transfer`, 100.00.
- `pendingRefund` is a pending refund record on that payment.
- `waitingRefund()` builds a payment with `displayStatus: 'refund_pending'` and one pending refund.
- `beforeEach` sets a fresh Pinia and awaits `loadLocale('en')`.
- The `describe('PaymentPanel')` block checks, via `data-test` selectors:
  - **Form visibility:** the form (`payment-submit`) shows while the order is payable.
  - **No card offered:**
    - With no card method, or only `bank_transfer`, there is no card form or method select, and `payment-card-unavailable` shows.
    - `fetchMethods` is called once when no methods are known, and not when the cart already loaded them.
  - **Test cards:** the method select (`payment-method-select`) appears in a development build. The picker is a lazy chunk, so the test uses `vi.waitFor` with a 15s timeout inside a 20s test timeout.
  - **Payment deadline** (`payment-deadline`):
    - It shows while the order is payable and `payBy` is given.
    - It is hidden without `payBy`.
    - It is hidden once the order is not payable.
  - **Hand-paid payment with a refund waiting:**
    - A pending refund shows `payment-refund-pending`.
    - A pending refund is shown ahead of an already confirmed one.
    - Refunds settled by hand show `payment-refunded-by-hand`.
    - An open-refund-free canceled order shows no refund line.
    - A failed card refund shows `payment-card-refund-pending`.
    - A refund with `owedAnotherWay` shows `payment-refund-owed-another-way`, with text containing "agree another way".
  - **Paid-by line:** `payment-offline-detail` shows only for money that arrived, and is hidden when the payment is canceled.
  - **Re-checking the record belongs to this order:**
    - `fetchPaymentForOrder` is called again when `orderId` changes without a remount.
    - A payment left over from the previous order stops being shown. (The visible part of this test is cut off.)

## Relationships
- `PaymentPanel.vue` is the component under test.
- `store.ts` supplies `usePaymentsStore`. The tests assign state on the store directly and spy on `fetchPaymentForOrder` and `fetchMethods`.
- `payment-fixtures.ts` supplies `aPayment`, used to build the base payment.
- `tests/support/unit/wire-modules.ts` supplies `wireModulesIntoCore`, which is called once at module load.
- `tests/support/unit/mounted-vm.ts` supplies `nextRenderTick`, which the tests await after changing the store's payment.
- The tests also import `i18n` and `loadLocale` from `@/i18n`, and the Vuetify plugin from `@/ui/vuetify`.

## Notes
- The refund lines are expected to follow the server's `displayStatus`, not a guess from the order's status.
- The store's `payment` ref is shared across orders. `OrderTarget.vue` reuses one panel instance across orders, so the panel must re-fetch when `orderId` changes and must not render a stale record.
- The deadline must show for card orders too, not only in `TransferInstructionsPanel`, which a card order never mounts.
- Tests that change `store.payment` after mounting must await `nextRenderTick(wrapper)` before asserting.
