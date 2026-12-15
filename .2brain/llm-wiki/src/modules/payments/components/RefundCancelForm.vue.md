---
source: src/modules/payments/components/RefundCancelForm.vue
generated_at: 2026-12-14T12:09:31.400193+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/RefundCancelForm.vue

## Purpose
A small form where a staff member writes the required note for voiding a single refund. It validates the note and emits it to the host. It does not send the request or handle failures. The hosting drawer does both, so a refusal shows where the refund is listed.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'RefundCancelForm'`. This gives the component a stable name for devtools and `<KeepAlive>`, which `<script setup>` can't declare.
- **Prop `busy: boolean`**: set by the host while its request is in flight. It disables both buttons to prevent a second submit.
- **Emits**:
  - `submit(note: string)`: sent when the note is valid.
  - `dismiss`: sent when the staff member closes the form without voiding.
- **`schema`**: `z.object({ note: cancelRefundNoteSchema })`, a single-field schema.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): provides `form` (initial `{ note: '' }`), `formErrors`, `showFormErrors` and `handleSubmit`.
  - It receives `formElement` for native-validity wiring.
  - `revalidateOn: locale` re-validates messages when the locale changes.
  - `onInvalid` shows a `generic.fix-errors` toast through `useNotificationsStore().addMessage`.
- **`submitForm`**: calls `handleSubmit` and emits `submit` with the validated `note`.
- **Template**: a `novalidate` form with:
  - a `v-text-field` for the note, with a persistent hint, `maxlength` set to `cancelRefundNoteMax`, and errors bound through `fieldErrorProps`, shown only when `showFormErrors` is true;
  - a red "submit" button (`type="submit"`);
  - a text "dismiss" button that emits `dismiss`.
- **Test hooks**: `data-test` attributes `refund-cancel-form`, `refund-cancel-note`, `refund-cancel-submit` and `refund-cancel-dismiss`.

## Relationships
- **`src/modules/payments/schemas.ts`**: supplies `cancelRefundNoteSchema`, the note's validation rules, and `cancelRefundNoteMax`, the input's `maxlength`. It is imported as `../schemas.ts`.
- **`PaymentDrawer.vue`**: listed as a neighbor. The module comment says the hosting drawer owns the request and its failure display, which matches this relationship. The component code doesn't import it.
- **`index.ts`** and **`TwoFactorChallenge.vue`**: listed as graph neighbors. Nothing in this file references them.

## Notes
- All labels, hints and button text use i18n keys under `refund-cancel-form.*`.
- Per the code comment, the note is required because the audit records the reason for the void. The comment on `submitForm` says the note is trimmed, but trimming isn't visible in this file, so it presumably comes from the schema or the validation helper.
