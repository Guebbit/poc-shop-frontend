---
source: src/modules/returns/components/CancelRemainderDialog.vue
source_sha256: b62c4f8776f62ca335b6bfbb7eddb901899da6073e209ec5ef3dd13df5fc2135
context_sha256: 601daf9c111ab832b2464989155f5db8656af57866fbe72a9b4bfc0ee10f266c
generated_at: 2026-12-14T12:33:49.093544+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/CancelRemainderDialog.vue

## Purpose
A confirm dialog that cancels the not-yet-shipped remainder of one fulfillment order. It shows the server-computed refund (`option.refundAmount`, from `GET /returns/options`) and never sums amounts on the client. The buyer uses it as part of exercising their withdrawal. Staff use it on the refund key and can add a note, or record the buyer's own withdrawal along with the day and channel the buyer stated it.

## Key elements
- **Props**: `orderId`, `currency` (ISO-4217), `option` (`CancelableFulfillmentOrder`: number, lines, `refundAmount`, `shippingRefund`, `fulfillmentOrderId`), and `mode` (`'buyer' | 'staff'`).
- **`v-model`** (`isOpen`): controls whether the dialog is open.
- **Emit `canceled`**: fired after a successful cancellation so the owning page can re-read the order.
- **Local state**: `note`, `asWithdrawal`, `requestedAt`, `statedVia`, `triedStatement`.
- **`statementOk`**: computed. It is always true unless `asWithdrawal` is set. Otherwise it needs `isStatedInTime(requestedAt)` and `isStatementChannel(statedVia)`.
- **`refundText` / `shippingText`**: the refund and shipping amounts formatted with `formatCurrency` in the order's currency.
- **`watch(isOpen)`**: on open, resets all fields and clears the error.
- **`submit()`**:
  - Sets `triedStatement` and stops if `statementOk` is false.
  - Calls `openReturn` with `kind: 'cancellation'` and the `fulfillmentOrderId`.
  - `reason` is `'withdrawal'` for the buyer or when `asWithdrawal` is set, and `'other'` otherwise.
  - `note` is sent only in staff mode, and only if non-empty after trimming.
  - `requestedAt` (via `localToIso`) and `statedVia` are sent only when recording a withdrawal.
  - On success it shows a toast, closes the dialog and emits `canceled`. On failure it calls `reportCancelError`.
- **Template**:
  - Wrapped in `DialogShell`, using `DIALOG_MAX_WIDTH.form`.
  - Lists the cancelled lines and the refund.
  - Shows a shipping line only when `compareDecimals(shippingRefund, '0') > 0`.
  - Staff-only controls: the "as withdrawal" checkbox, `StatedAtFields`, and the note textarea.
  - `InlineErrorAlert` for blocking errors.
  - Back and confirm buttons, with confirm disabled while `loading`.

## Relationships
- **`src/modules/returns/store.ts`**: `useReturnsStore` supplies `openReturn` (the `POST /returns` call) and the `loading` flag used to disable confirm.
- **`src/modules/returns/domain/statement.ts`**: provides `STATEMENT_CHANNELS`, `isStatedInTime`, `isStatementChannel` and `localToIso` for validating and converting the stated withdrawal.
- **`src/modules/returns/components/StatedAtFields.vue`**: rendered in staff mode when `asWithdrawal` is set. It is bound with `v-model:requested-at` and `v-model:stated-via`, with `with-channel` and `date-required`, and receives error arrays. Its errors reuse the `record-withdrawal-dialog.*` translation keys.
- **`src/modules/returns/components/WithdrawalPanel.vue`**: a graph neighbor, but this file does not import it, so no direct interaction is visible here. The header comment says the buyer calls this dialog as part of their withdrawal.
- **`src/modules/returns/index.ts`**: a graph neighbor, but this file does not reference it.
- **`src/modules/returns/tests/cancel-remainder-dialog.spec.ts`**: the spec for this component. The template exposes `data-test` hooks such as `cancel-remainder-confirm` and `cancel-remainder-error`.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but it is not imported here.
- **Shared UI and utilities**: `DialogShell`, `InlineErrorAlert`, `useBlockingError`, `formatCurrency`, `compareDecimals`, and `useNotificationsStore` from `@guebbit/vue-toolkit`.

## Notes
- The step-up prompt for the refund key belongs to the http layer, so it appears before `openReturn` resolves. Refusals (window closed, lost race, step-up failure) show inline in the dialog through `useBlockingError`, not as toasts.
- Statement validation applies only when `asWithdrawal` is on. The date and channel error messages show only after the first submit attempt (`triedStatement`).
- The note is sent only in staff mode, and the textarea has `maxlength="1000"`.
- The `channel` value sent is looked up in `STATEMENT_CHANNELS`, so only a known channel reaches the request.
