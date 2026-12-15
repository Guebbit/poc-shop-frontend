---
source: src/modules/returns/components/ReturnRequestForm.vue
source_sha256: c08d59c3f96079e1df0bada79b69309adcfc229b92d34e857ef8d1f2fa330e62
context_sha256: 2a8cb934afeb7b6605201e7563fb4064eac0cbd4a65045324d83e03206bbe4b5
generated_at: 2026-12-14T12:34:26.650559+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/ReturnRequestForm.vue

## Purpose
The customer-facing form for opening a return (`POST /returns`) with a reason other than `withdrawal`. It covers faulty or wrong goods, other reasons, and sending back only part of an order. The right of withdrawal stays a separate reason-free button in `WithdrawalPanel`. Staff can also use it for a buyer who phoned. The server re-checks every limit, so the form only blocks impossible requests.

## Key elements
- **Props**: `orderId`, `lines` (`ReturnOptionLine[]`, each with the quantity still returnable), `reasons` (the reasons the server still allows), and optional `staff` and `exceptions` (reasons already past their deadline).
- **Emit**: `opened`, fired after a return is opened successfully so the owning page can re-read the order and list.
- **Named block**: a separate `<script>` block sets `name: 'ReturnRequestForm'`. It gives devtools and `<KeepAlive>` a stable name.
- **`REASONS` / `reasonChoices` / `reasonOptions`**: the selectable reasons are `defective`, `wrong_item` and `other`, filtered by `props.reasons`. `withdrawal` is deliberately excluded.
- **`schema`** (zod): validates the following fields.
  - `reason` must be one of the allowed choices.
  - `note` uses `returnNoteSchema`.
  - `preferredRemedy` is a plain string.
  - `requestedAt` is empty or a valid, not-future date (`isStatedInTime`).
  - `lines` is a record of productId to quantity string. It must be non-empty, and each quantity must be an integer from 1 up to the remaining amount (`isValidQuantity` / `remainingOf`).
- **`useStructureFormValidation`**: provides `form`, `formErrors`, `showFormErrors`, `handleSubmit`, `applyServerErrors` and `resetForm`. It re-validates when the locale changes, and an invalid submit shows a `generic.fix-errors` toast.
- **`choosesRemedy` / `remedyOptions`**: `hasRemedyChoice` decides whether the chosen reason lets the buyer state a preferred remedy. The options come from `REMEDIES`.
- **`isLineShut`**: for non-staff, the reason `other` shuts lines that are not `withdrawable`. A `watch` on the reason unticks any line the new reason shuts.
- **`reasonIsException`**: a preview of whether the chosen reason is past its deadline, so opening it would record an exception.
- **`isPicked` / `setPicked` / `setQuantity`**: manage the ticked lines. Ticking defaults to the full remaining quantity, and the record is replaced rather than mutated so validation sees the change.
- **`expanded` / `collapse`**: the form starts collapsed behind one button. `collapse` resets the form, clears the error and closes it.
- **`submit`**: validates, then calls `openReturn`. The payload has these parts.
  - It always carries `orderId`, `reason` and the ticked `lines`.
  - It carries the trimmed `note` only when it is non-empty.
  - It carries `preferredRemedy` only for remedy-eligible reasons.
  - It carries `requestedAt` only for staff, converted with `localToIso`.

  On success it shows a toast, collapses the form and emits `opened`. On failure it calls `applyServerErrors`, falling back to `reportOpenError` for unmapped errors.
- **`useBlockingError`**: holds a server refusal that can't attach to a field (such as a closed window or an excluded line).

## Relationships
- **`src/modules/returns/store.ts`**: `useReturnsStore` supplies `openReturn` and the `loading` ref, which prevents double submits.
- **`src/modules/returns/schemas.ts`**: supplies `returnNoteSchema` and `returnNoteMax`.
- **`src/modules/returns/domain/statement.ts`**: supplies `isStatedInTime` and `localToIso` for the staff "day asked" date.
- **`src/modules/returns/domain/remedy.ts`**: supplies `hasRemedyChoice` and `REMEDIES`.
- **`src/modules/returns/components/StatedAtFields.vue`**: imported by this component for the staff date input.
- **`src/modules/returns/components/WithdrawalPanel.vue`**: the sibling that owns the withdrawal path, which this form excludes. Both components have their own specs (`return-request-form.spec.ts`, `withdrawal-panel.spec.ts`).
- **`src/modules/returns/tests/return-request-form.spec.ts`**: tests this component.
- **`@guebbit/vue-toolkit`**: the notifications store and the form validation composable.

## Notes
- `reason` starts empty on purpose, because a default reason would be a claim the customer never made.
- `onUnmapped` also runs for rejections with no field or form message, such as a bare 409. In that case the blocking alert is the only thing the user sees.
- `reasonIsException` is only a preview. The server judges the deadline on the day the buyer asked.
- Staff are never blocked by `isLineShut`.
