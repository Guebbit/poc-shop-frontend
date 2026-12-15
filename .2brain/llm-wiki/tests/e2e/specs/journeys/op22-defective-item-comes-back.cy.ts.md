---
source: tests/e2e/specs/journeys/op22-defective-item-comes-back.cy.ts
source_sha256: b6b56df89d50b8bd33260921edc6d6e6473b053a4632364554db8b0bfe2210e3
context_sha256: 326cd4685141cf07152a73fcdae0df8f42eae6974be10d7dd7c4803b7a361fcd
generated_at: 2026-12-14T14:13:30.013860+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op22-defective-item-comes-back.cy.ts

## Purpose
A Cypress end-to-end journey (OP22) for the non-withdrawal return path: a customer reports faulty goods, support answers (approves one request, declines the other with a coded reason and message), the warehouse receives the approved parcel, and the customer then sees both outcomes. It checks that each role is offered only its own actions, that the refund covers the full payment including delivery with no deduction, and that the side effects (inventory restock, credit note, mails) happen. Opening a request is out of scope (CU31's story). The file is tagged `requires-module: account, inventory, orders, payments, returns`.

## Key elements
- `DECLINE_CODE_LABEL` / `DECLINE_REASON`: the coded reason ("No defect found") and the free-text message support uses when declining.
- `SEEDED_CANCELLATIONS`: the seed holds one extra closed withdrawal cancellation, so unfiltered lists show that many more rows.
- `ReturnLike`, `OptionsLike`, `PaymentLike`: minimal local types for the API responses the test reads.
- `filterReturnsBy(filter, label)`: picks a `status` or `reason` filter option and clicks search.
- `listShows(ids, others)`: asserts the number of `return-open` rows and that each expected return id appears, matched by each row's link address (`href$`), not by position.
- The single `it` runs the whole story, with each phase marked by `cy.step`:
  1. Support filters the queue.
  2. Support approves the first return and declines the second. The decline first fails with "A reason is required" and leaves the return `requested`.
  3. The list is re-filtered by Declined and Approved.
  4. The warehouse receives the approved return. The receive form shows no deduction and the refund remedy is pre-checked. The return ends `closed`.
  5. The refund equals the payment amount in cents. The inventory ledger shows a "Restock" movement against the order, and there is exactly one credit note.
  6. The customer sees both returns, the decline reason and message, and no staff actions.
  7. The customer was mailed "approved", "refunded" and "declined" messages, and the decline mail contains the reason.
  8. A declined request releases its quantity: it is returnable again via the options API and in the order's request form.

## Relationships
- `scripts/e2e/mail-message.ts`: supplies `mailMentions`, used to check that the decline mail contains `DECLINE_REASON`.
- `tests/support/e2e/steps.ts`: supplies `centsOf` (reads the refund amount from the UI), `creditNotesOf`, `orderMailTo` and `paymentOfOrder`, used for the refund, credit-note and mail assertions.

## Notes
- The test also uses custom Cypress commands defined elsewhere (`cy.restore`, `cy.subjectId`, `cy.loginAs`, `cy.switchUser`, `cy.apiAs`, `cy.pickOption`, `cy.step`).
- The return ids come from seeded subjects `return.requested` and `return.requestedSecond`.
- `beforeEach` visits `/en`, restores the seed with `cy.restore()`, then visits again.
- The roles used are `support`, `warehouse`, `user` and `admin` (admin only for payment and credit-note lookups).
- Staff-only controls are asserted absent for the wrong role (support has no receive form, the warehouse has no approve or decline, the customer has no staff action buttons).
