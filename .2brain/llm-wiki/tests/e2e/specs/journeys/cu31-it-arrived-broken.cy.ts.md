---
source: tests/e2e/specs/journeys/cu31-it-arrived-broken.cy.ts
source_sha256: e04137ed540d857314a1d2fd39b62ae8fda5c690303476adff3dabe67df41b2f
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:59:31.265858+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu31-it-arrived-broken.cy.ts

## Purpose
Cypress end-to-end journey "CU31 · It arrived broken". A customer has a delivered order with two lines. They return part of one line as defective through the "Return goods" form. Support approves the return, the warehouse receives it, and the money goes back. They then return the rest as the wrong item. The story checks that the form refuses invalid input. It also checks the shipping rule for part-returns: shipping is refunded only with the return that takes the last unit, and in full when the goods were faulty or not what was ordered. Money is compared in cents against what the API reports, never against a sum computed on the page.

## Key elements
- `// requires-module:` header: declares the modules the spec needs (account, delivery, inventory, orders, payments, returns).
- `OrderLike`, `PaymentLike`, `ReturnListItemLike`, `ReturnLike`, `OptionsLike`: minimal local interfaces for the API responses the story reads.
- `inCents(amount)`: converts a decimal string or number to integer cents with `Math.round(Number(amount) * 100)`.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single `it` test, in order:
  - Reads the `order.deliveredTwoLines` subject and the order via the API. It asserts line A holds 2 units and line B holds 1, and records each line's product id and price in cents.
  - As the customer, checks that the return form is offered.
  - Submits the form empty and expects the "Pick at least one item" and "Choose a reason" errors.
  - Enters quantity 3 on line A and expects the quantity error. The `@openReturn` intercept must show no requests.
  - Sets quantity 1, adds a note, and double-clicks submit. The test asserts the request body and the 201 response (`requested`, `defective`), and that exactly one request went out.
  - Checks the "received" mail.
  - Checks that `/returns/options` and the form now offer only the remaining quantity ("Quantity (up to 1)").
  - As support, confirms the receive form is absent, approves the return, and checks the approved status and mail. Support does not see the customer's return form on the order page.
  - As the warehouse, receives it with the refund remedy preselected and no deduction field. The refund equals one unit's price in cents, with no shipping. The inventory movement shows "Restock".
  - Checks the payment (`partially_refunded`, `amountRefunded` equal to line A's price), one credit note, the refunded mail, and the customer-side UI markers.
  - Creates a second `wrong_item` return through the API for A and B (one unit each), then approves and receives it as support and warehouse. The visible content ends partway through this step.

## Relationships
Imports `creditNotesOf`, `centsOf`, `eventually`, `orderMailTo` and `paymentOfOrder` from `tests/support/e2e/steps.ts`. They are used for these checks:
- `centsOf`: reads the refund amount from the UI in cents.
- `eventually`: polls until the refund shows up on the payment.
- `paymentOfOrder`: fetches the order's payment as admin.
- `creditNotesOf`: fetches the order's credit notes.
- `orderMailTo`: asserts that a mail was sent to the customer.

## Notes
- The spec also calls custom Cypress commands (`cy.restore`, `cy.subjectId`, `cy.apiAs`, `cy.loginAs`, `cy.switchUser`, `cy.step`, `cy.pickOption`). They are not defined in this file.
- The roles `user`, `support`, `warehouse` and `admin` are used. Receiving is checked to be a warehouse action and not a support one.
- Selectors use `data-test` attributes.
- The refund is derived from the product prices the API returns, not from totals shown in the UI.
- The refund and payment checks use `eventually` because the refund is not instant.
