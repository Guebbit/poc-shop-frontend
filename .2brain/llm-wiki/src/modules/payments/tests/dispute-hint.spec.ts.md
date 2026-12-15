---
source: src/modules/payments/tests/dispute-hint.spec.ts
source_sha256: 0a3c98364fbf1019885002d10152e40f9c23f014faaf80e5753bac91e32a2ed4
context_sha256: aa2522cd6b4722a4460491d6132a90cf14b7201bc358e7cd401e15ca92f6a7d3
generated_at: 2026-12-14T12:13:14.513162+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/dispute-hint.spec.ts

## Purpose
Vitest unit tests for `disputeHintFor`, which decides which of the two allowed buttons ("Mark returned" or "Cancel refund") to suggest when a refund was refused as disputed. The tests pin down how dispute kind, status and the refund's failure reason map to a hint.

## Key elements
- `dispute(kind, status)` is a local factory that builds a `Dispute` (from `@types`). The fields the hint ignores are filled with fixed values: reason `fraudulent`, 50.00 EUR, funds withdrawn, and fixed timestamps.
- `DISPUTED` is a constant refund fragment, `{ failureReason: 'disputed' }`.
- The `describe('disputeHintFor')` block covers these cases:
  - A chargeback with status `lost` or `accepted` returns `'lost'`, which points to Mark returned.
  - A chargeback with status `won` returns `'won'`, which points to Cancel refund.
  - A won chargeback together with a lost one returns `'lost'`. Lost takes precedence.
  - Each of these is expected `toBeUndefined`: an inquiry (even one with status `lost`), a chargeback with status `needs_response`, and no `disputes` on file (`{}`).
  - A refund with `failureReason: 'declined'` is expected `toBeUndefined`, even when the dispute is a lost chargeback.

## Relationships
- Tests `disputeHintFor` from `src/modules/payments/dispute-hint.ts`, the only module under test.
- Imports the `Dispute` type from `@types`.

## Notes
- The first argument is an object with an optional `disputes` array. The second is the refund, which only needs `failureReason`.
- The result is `'lost'`, `'won'` or no value (checked with `toBeUndefined`). These are hint categories, not button labels.
