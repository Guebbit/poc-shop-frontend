---
source: src/modules/returns/components/WithdrawalPanel.vue
source_sha256: e81886a8575eab5b98fe7c45eb3fbe78be8d3b30ef934a68703055446f09201c
context_sha256: eeedd46eff930c3933ad41941e53787e846ec04d009af09b3da5ee02943da4dc
generated_at: 2026-12-14T12:35:29.180764+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/WithdrawalPanel.vue

## Purpose
The returns section of an order page. It shows the EU "withdraw from contract" button and the cancel and return options the server says are still available. It also lists returns or withdrawals already opened on the order. The component does no counting of its own and never reads the withdrawal period. Everything it offers comes from `Order.actions.*` props and from `GET /returns/options`.

## Key elements
- **Props**:
  - `orderId`.
  - `canWithdraw`, from `Order.actions.withdraw`. It is true only for the buyer.
  - `withdrawBlocked`, a `WithdrawBlockedReason`. When set, the button shows disabled with the reason instead of disappearing.
  - `withdrawUntil`, shown as a date only.
  - `orderNumber`, used by the "contact us" link.
- **Emit**: `opened` fires after a withdrawal, return, recorded withdrawal or cancellation. The owning page then re-reads the order.
- **State**:
  - `opened` holds the returns already opened on the order.
  - `options` holds the server's `ReturnOptions`.
  - `cancelling` is the remainder whose cancel dialog is open. `cancelOpen` is a computed two-way flag over it.
  - `recordOpen` controls the record-withdrawal dialog.
- **Computeds**:
  - `cancelMode` is `'buyer'` when `canWithdraw` is set. It is `'staff'` when the session has `create:Refund`. Otherwise it is undefined.
  - `staffMode` means not the buyer, no blocked reason, and the session has `update:Return`.
  - `canRecordWithdrawal` requires `staffMode` and `'withdrawal'` among the server's reasons.
  - `cancelable` holds the server's cancelable remainders with `cancel` true. It is empty when there is no `cancelMode`.
  - `returnLines` is `options.returnable`.
  - `formReasons` is the server's reasons without `withdrawal`.
  - `hasContact` is `router.hasRoute('Contact')`.
- **`loadOpened`**: fetches the order's returns and the return options in parallel. A failed read falls back to an empty list or `undefined` instead of blocking. It runs on mount and after every `opened` event.
- **`handleWithdraw`**: wrapped in `singleFlight`. It asks for confirmation through `useDialogStore().confirm`. If accepted, it calls `openReturn({ orderId, reason: 'withdrawal' })`, shows a success toast, emits `opened` and reloads. Errors go through `useBlockingError` and show in an `InlineErrorAlert` next to the button.
- **`handleReturnOpened`, `handleRecorded`, `handleCanceled`**: each emits `opened` and calls `loadOpened`.
- **Template**:
  - The section renders only if there is something to show: `canWithdraw`, `withdrawBlocked`, `canRecordWithdrawal`, opened returns, return lines, or cancelable remainders.
  - The buyer sees the withdraw button with a "valid until" date, or a note that the window runs until delivery.
  - When the button is blocked, a reason and an optional contact router-link are shown. The link carries `category: 'cancellation'` and `reference: orderNumber`.
  - Staff see a record-withdrawal hint and a button that opens the dialog.
  - The rest of the template is cut off in the provided content.

## Relationships
- `src/modules/returns/store.ts` (`useReturnsStore`): provides `openReturn`, `fetchOrderReturns`, `fetchReturnOptions` and the `loading` ref that disables the buttons.
- `CancelRemainderDialog.vue`, `RecordWithdrawalDialog.vue` and `ReturnRequestForm.vue` are imported and used as child components.
  - Their open state and callbacks are tied to `cancelling`/`cancelOpen`, `recordOpen`, and the `handle*` handlers.
  - The exact bindings are not visible in the provided content.
  - `ReturnRequestForm` is fed `returnLines` and `formReasons`.
- `src/modules/returns/index.ts` and `src/modules/returns/tests/withdrawal-panel.spec.ts` are related through the graph. The provided content does not show how.
- Outside the module it depends on `useSessionStore` for permission checks, `useDialogStore` for confirmation, `useNotificationsStore` from `@guebbit/vue-toolkit` for toasts, and `InlineErrorAlert`.
- It also depends on `useBlockingError`, `singleFlight`, the formatters, and `routerLinkI18n`.

## Notes
- The file has two `<script>` blocks. The plain one only sets `name: 'WithdrawalPanel'`, because `<script setup>` cannot declare a name.
- The withdrawal button asks for confirmation and takes no reason, as the directive requires.
- `withdrawal` is left out of the form's reasons because the panel's own button covers it.
- `handleRecorded` and `handleCanceled` have the same body as `handleReturnOpened`.
- The "contact us" link appears only when the build has a `Contact` route, which the `tasks` module provides.
