---
source: src/modules/payments/schemas.ts
source_sha256: 93fe4251ec57289aaebf78a7a605932dd25849bd075d3f9532bc7fe34ef00776
context_sha256: f686e42c23e4cd204c493b9b63ff68e1ee60f4e872c09ce1434bfcc564e72478
generated_at: 2026-12-19T11:36:16.958295+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/schemas.ts

## Purpose
Holds the Zod validation schemas for the payments forms. It also re-exports the API contract's maximum-length bounds under form-specific names. Components don't import `@api/schemas` directly, so they get the bounds from here.

## Key elements
- `cancelRefundNoteSchema`: a trimmed string for the staff note on a voided refund. It is required (min 1) and capped at `cancelRefundBodyNoteMax`. Both error messages come from `translate()` (`refund-cancel-form.error-note-required` and `refund-cancel-form.error-note-too-long`, which receives `{ max }`).
- `reconcileReasonSchema`: a trimmed string for the reason a payment is marked reconciled after an over-refund. It is required and capped at `reconcilePaymentBodyReasonMax`. Its messages use `reconcile-payment-form.error-reason-required` and `reconcile-payment-form.error-reason-too-long`, which also receives `{ max }`.
- `offlineReferenceMax`: re-export of `recordOrderPaymentBodyReferenceMax`, the longest reference on an offline payment.
- `cancelRefundNoteMax`: re-export of `cancelRefundBodyNoteMax`.
- `reconcileReasonMax`: re-export of `reconcilePaymentBodyReasonMax`.

## Relationships
- Imports `z` from `zod`, `translate` from `@/i18n`, and the max-length constants from `@api/schemas`.
- `RefundCancelForm.vue` and `ReconcilePaymentForm.vue` correspond to the cancel-refund note and reconcile-reason schemas and bounds. This is inferred from the matching i18n key prefixes (`refund-cancel-form`, `reconcile-payment-form`).
- `RecordOfflinePaymentForm.vue` corresponds to `offlineReferenceMax`, which bounds the offline payment reference. No schema for it is defined in this file.

## Notes
- Error messages are lazy callbacks (`error: () => translate(...)`). They are resolved when validation fails, not when the module loads.
- The inputs are trimmed before the length checks, so whitespace-only input fails the required check.
- The cap values live in the API contract, not here, so the form limits stay in step with the backend.
