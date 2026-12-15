---
source: src/modules/payments/schemas.ts
source_sha256: 05efa815505fa9bd4366222c86e1c9ffbe4b7122e1e0397d6956566bdca4b378
context_sha256: 86e4e1b21ab8f3e726ac95f8c3ae87a99d390ae98caa53bd2eaeaf436399f604
generated_at: 2026-12-14T12:12:24.927664+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/schemas.ts

## Purpose
Holds the validation bounds and Zod schema for the payments forms. It re-exports contract limits from `@api/schemas` under form-friendly names, because components don't import `@api/schemas` directly. It also defines the schema for the note on a voided refund.

## Key elements
- `offlineReferenceMax`: re-export of `recordOrderPaymentBodyReferenceMax`. It is the maximum length of the reference on an offline payment.
- `cancelRefundNoteMax`: re-export of `cancelRefundBodyNoteMax`. It is the maximum length of the note on a voided refund.
- `cancelRefundNoteSchema`: a Zod string schema for the staff note on a voided refund.
  - It trims the input.
  - It requires at least 1 character. The error message is `refund-cancel-form.error-note-required`.
  - It enforces a maximum of `cancelRefundBodyNoteMax`. The error message is `refund-cancel-form.error-note-too-long`, with `{ max }` interpolated.

## Relationships
- Imports `z` from `zod`, `translate` from `@/i18n`, and `cancelRefundBodyNoteMax` from `@api/schemas`.
- The graph neighbors are `RecordOfflinePaymentForm.vue` and `RefundCancelForm.vue`. They are the payments form components this module serves. The file's doc comment says components get the offline-reference and refund-note limits through this module rather than `@api/schemas`. By name, `offlineReferenceMax` pairs with the offline payment form and `cancelRefundNoteMax` and `cancelRefundNoteSchema` pair with the refund cancel form. The file doesn't show which symbols each component actually imports.

## Notes
- Error messages are lazy callbacks (`error: () => translate(...)`). They are translated when validation fails, not when the module loads.
- The note is required because the audit must record why the refund was voided.
- Trimming happens before the length checks, so whitespace-only input fails as "required".
