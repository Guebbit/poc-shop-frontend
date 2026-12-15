---
source: src/modules/returns/components/RecordWithdrawalDialog.vue
source_sha256: 1bf113f9495ffd4c92b3a51c7b84d907e212e45e7485f0312ccbcd880a1fe626
context_sha256: ebea3946a34cdc3090f1c1a1b4b9d7ba47b1763a2b9a28d28a284eef8eadfa04
generated_at: 2026-12-14T12:34:06.602114+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/RecordWithdrawalDialog.vue

## Purpose
A staff-facing dialog for recording a withdrawal that a buyer stated by phone, email or letter. Staff enter the day the buyer sent it and the channel. The dialog then opens a return with `reason: 'withdrawal'` (`POST /returns`) through the returns store. Per the module doc, the server judges the withdrawal window on the stated day, so a late-read withdrawal that was sent in time is still accepted. The doc also says the http layer's step-up asks for the password first, because this is a legal record that, before dispatch, also cancels and refunds the order.

## Key elements
- **Props / model / emit**
  - `orderId` prop: the order the buyer withdrew from.
  - `v-model` (`isOpen`, required boolean): whether the dialog is open.
  - `recorded` event: emitted after success so the owning page can re-read the order.
- **`schema`**: a zod schema with two required fields.
  - `requestedAt` must be non-empty and pass `isStatedInTime`.
  - `statedVia` must pass `isStatementChannel`.
  - Error messages are i18n strings.
- **`useStructureFormValidation`**: provides `form`, `formErrors`, `showFormErrors`, `handleSubmit`, `applyServerErrors` and `resetForm`. It re-validates when `locale` changes. On invalid input it shows a `generic.fix-errors` toast.
- **`useBlockingError`**: holds `recordError`, which is shown in an `InlineErrorAlert` next to the confirm button.
- **`watch(isOpen)`**: each time the dialog opens, it resets the form and clears the blocking error.
- **`submit`**: runs `handleSubmit`.
  - It narrows `statedVia` to a known channel from `STATEMENT_CHANNELS` and converts `requestedAt` with `localToIso`.
  - It calls `openReturn({ orderId, reason: 'withdrawal', requestedAt, statedVia })`.
  - On success it shows a success toast, closes the dialog and emits `recorded`.
  - On failure it calls `applyServerErrors`. Errors it can't map to a field go to `reportRecordError`.
- **Template**: a `DialogShell` (width `DIALOG_MAX_WIDTH.form`) holding a title, a lead paragraph and a `novalidate` form. The form has `StatedAtFields`, the inline error, a cancel button and an error-coloured submit button. Submit is disabled while the store's `loading` is true. The root element has `data-test` hooks such as `record-withdrawal-dialog`, `record-withdrawal-form` and `record-withdrawal-confirm`.

## Relationships
- `src/modules/returns/store.ts`: `useReturnsStore` supplies `openReturn` and the `loading` flag, which guards against a double submit.
- `src/modules/returns/domain/statement.ts`: supplies `STATEMENT_CHANNELS`, `isStatedInTime`, `isStatementChannel` and `localToIso`.
- `src/modules/returns/components/StatedAtFields.vue`: renders the date and channel inputs. It is used with `with-channel` and `date-required`, and it receives the validation errors only when `showFormErrors` is true.
- `src/modules/returns/tests/record-withdrawal-dialog.spec.ts`: the spec for this component.
- Shared UI and infrastructure: `DialogShell`, `InlineErrorAlert`, `use-blocking-error` and `dialog-width`.
- `@guebbit/vue-toolkit`: supplies the notifications store and the form validation.

## Notes
- Password step-up is not handled in this file. The module doc attributes it to the http layer.
- Late-arriving server errors that don't map to a form field are shown inline in the dialog and don't close it.
- The `if (!channel || !stated) return Promise.resolve()` guard exists only to narrow types for the request. The schema has already rejected those cases.
