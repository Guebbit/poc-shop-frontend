---
source: src/modules/payments/components/RefundCancelForm.vue
source_sha256: c16e4f2854b4ed2504aa3ca1260c88f51c5ec0e591e4535920998d46649fcb22
context_sha256: 7665b41af83c2e8b223cda1a819292056f01d7bc4bec7459dfeaf408bc7bbf07
generated_at: 2026-12-19T11:35:28.545302+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/RefundCancelForm.vue

## Purpose
A small form where a staff member writes the required note for voiding a single refund. The form validates the note and emits it upward. It does not send the request or handle a failure. The hosting drawer does both, so a refusal shows where the refund is listed.

## Key elements
- **Named script block**: a plain `<script>` that sets `name: 'RefundCancelForm'`. It gives devtools and `<KeepAlive>` a stable name, because `<script setup>` can't declare one.
- **Prop `busy: boolean`**: the host sets it while its request is in flight. It disables both buttons, which blocks a second submit.
- **Emits**:
  - `submit(note: string)`: sent when the note is valid.
  - `dismiss`: sent when the staff member closes the form without voiding the refund.
- **`schema`**: `z.object({ note: cancelRefundNoteSchema })`. This is the form's only field.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): provides `form`, `formErrors`, `showFormErrors` and `handleSubmit`.
  - It starts with `{ note: '' }`.
  - It gets the `formElement` ref for native-validity wiring.
  - It re-validates when `locale` changes (`revalidateOn: locale`).
  - On an invalid submit it shows a toast with `t('generic.fix-errors')`, through `useNotificationsStore().addMessage`.
- **`submitForm`**: calls `handleSubmit` and emits `submit` with the validated `note`.
- **Template**: a `novalidate` `<form>` with a `v-text-field` for the note and two buttons, submit (red, tonal) and dismiss (text).
  - The text field has a persistent hint and `:maxlength="cancelRefundNoteMax"`. Its errors come from `fieldErrorProps(...)`, and they only show when `showFormErrors` is true.
  - The `data-test` hooks are `refund-cancel-form`, `refund-cancel-note`, `refund-cancel-submit` and `refund-cancel-dismiss`.

## Relationships
- **`src/modules/payments/schemas.ts`**: supplies `cancelRefundNoteSchema`, which validates the note, and `cancelRefundNoteMax`, which sets the input's `maxlength`.
- **`src/modules/payments/components/PaymentDrawer.vue`**: the drawer that hosts this form. The component's own doc comment says the drawer owns the request and its failure display. The drawer is the expected consumer of the `busy` prop and the `submit`/`dismiss` events.
- **`src/modules/payments/index.ts`** and **`src/modules/account/views/TwoFactorChallenge.vue`**: they are graph neighbors, but this file contains no direct interaction with either.

## Notes
- The doc comments say the note is required because the audit records why the refund was voided.
- The `submitForm` doc says the note is trimmed. The trimming isn't visible in this file, so it presumably happens in the imported schema.
- Text comes from i18n keys under `refund-cancel-form.*`, plus the shared `generic.fix-errors`.
