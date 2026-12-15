---
source: src/modules/payments/dispute-hint.ts
source_sha256: 694507f08fade29b5461d9d9637cfab685e2848d5b0e4bd0b03929ccb9b62256
context_sha256: 9873148137eb78307ac26bf441cd9b2c614191525292b8bbebabe440976b0c10
generated_at: 2026-12-14T12:11:06.242531+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/dispute-hint.ts

## Purpose
Suggests which of two allowed actions staff should take on a refund the bank refused as `disputed`, based on the outcomes of the payment's chargebacks. The server decides what is allowed (`actions.settleRefundByHand`, `actions.cancelRefund`). This file only indicates which of those two buttons the dispute outcome points to.

## Key elements
- `DisputeHint` is the type `'lost' | 'won'`. `lost` means the bank kept the money, and `won` means the shop did.
- `disputeHintFor(payment, refund)` is the only function, and it is pure. It takes `Pick<Payment, 'disputes'>` and `Pick<Refund, 'failureReason'>`, and returns a `DisputeHint` or `undefined`.
  - It returns `undefined` if `refund.failureReason !== 'disputed'`.
  - It considers only disputes with `kind === 'chargeback'`. A missing `disputes` list is treated as empty.
  - It returns `'lost'` if any chargeback has status `lost` or `accepted`. The bank paid the buyer, so the refund is reported returned ("Mark returned").
  - Otherwise it returns `'won'` if any chargeback has status `won` ("Cancel refund", then refund by card).
  - Otherwise it returns `undefined`, for example when no chargeback has an outcome yet.

## Relationships
- `src/modules/payments/components/PaymentDrawer.vue` is a neighbor in the dependency graph. The file's docs describe the hint as pointing staff to one of two buttons, which suggests the drawer uses it, but the drawer's code isn't shown here.
- `src/modules/payments/tests/dispute-hint.spec.ts` is the spec file for this module.
- It imports the `Payment` and `Refund` types from `@types`.

## Notes
- A `lost` or `accepted` chargeback takes precedence over a `won` one when both exist.
- Inquiries (any non-chargeback dispute kind) are ignored, because an inquiry takes no money either way.
- The result is only a hint. Permissions still come from the server's `actions.*` flags.
