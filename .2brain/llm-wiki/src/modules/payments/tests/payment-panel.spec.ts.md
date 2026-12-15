---
source: src/modules/payments/tests/payment-panel.spec.ts
source_sha256: 2601b67ebbeca3908de1e4bc8711cf43c9973f29ec440bdeceb3cfd3708c4d09
context_sha256: 3917fead3b99444be03361ec22589fa89b05210e29f407783c856d2cab5c2f3e
generated_at: 2026-12-14T12:15:47.520740+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-panel.spec.ts

## Purpose
Vitest spec for the `PaymentPanel` component. It mounts the real component and spies on the payments store's own methods, the same pattern `record-offline-payment-form.spec.ts` uses. It is scoped to what the panel itself renders. The PSP sequence is already covered by store-level tests.

## Key elements
- `mountPanel(props?, offered?)`: mounts `PaymentPanel` with the Vuetify and i18n plugins and default props `orderId: 'order-1'` and `orderPayable: true`.
  - It sets `store.methods` to `offered`, which defaults to `[{ id: 'card' }]`. An empty array simulates a deployment with no card provider.
  - It stubs `fetchPaymentForOrder` and `fetchMethods` with `vi.spyOn(...).mockResolvedValue`.
  - It returns `{ store, wrapper }`.
- `handPaidSucceededPayment`: a settled `manual` / `bank_transfer` payment built with `aPayment`. It is the base fixture for the refund tests.
- `pendingRefund`: a pending refund record on that payment.
- `waitingRefund()`: builds a payment with `displayStatus: 'refund_pending'` and one pending refund.
- `beforeEach`: creates and activates a fresh Pinia, then awaits `loadLocale('en')`.
- Test groups under `describe('PaymentPanel')`. Each asserts on `data-test` selectors:
  - **Form visibility**: `payment-submit` is shown while the order is payable.
  - **No card offered**: no card form and no method select, `payment-card-unavailable` is shown, and a bank-transfer-only offering also shows no form. `fetchMethods` is called once when no methods are known, and not called when methods are already loaded.
  - **Test cards**: in a development build, `payment-method-select` appears once the lazy picker chunk has loaded. The test uses `vi.waitFor` with a 15s timeout and a 20s test timeout.
  - **Payment deadline**: `payment-deadline` shows only when the order is payable and `payBy` is given.
  - **Hand-paid refund lines**:
    - `payment-refund-pending` is shown when a refund is waiting, and takes precedence over `payment-refunded-by-hand`.
    - `payment-refunded-by-hand` is shown once nothing is waiting, for partial or whole refunds.
    - No refund line is shown when no refund is open.
    - A failed card refund shows `payment-card-refund-pending` and no operator prompt.
    - A failed card refund with `owedAnotherWay` shows `payment-refund-owed-another-way`, whose text contains "agree another way".
  - **Paid-by line**: `payment-offline-detail` shows only for money that arrived, and is hidden once the payment is canceled.
  - **Order-change re-checking**: the panel re-fetches when `orderId` changes without a remount. The group also has a test that no payment is shown after `orderId` moves on. That test is cut off in the visible content.

## Relationships
- `PaymentPanel.vue`: the component under test, mounted with `@vue/test-utils`.
- `store.ts`: `usePaymentsStore` supplies the store. The tests set `methods` and `payment` directly and spy on `fetchPaymentForOrder` and `fetchMethods`.
- `payment-fixtures.ts`: provides `aPayment`, which builds the base payment fixture.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load.
- `tests/support/unit/mounted-vm.ts`: `nextRenderTick(wrapper)` waits for a re-render after the store is mutated.
- `@/i18n` and `@/ui/vuetify`: supply the plugins and the `en` locale.

## Notes
- The refund line is driven by the server's `displayStatus` and the refund records. It is not inferred from the order's status.
- The store's `payment` ref is shared across orders. `OrderTarget.vue` reuses one panel instance across orders, which is why the spec covers re-fetching on `orderId` change and not rendering a stale payment.
- Deadline display does not depend on `TransferInstructionsPanel`, because card orders never mount it.
- Tests that mutate `store.payment` must await `nextRenderTick` before asserting.
