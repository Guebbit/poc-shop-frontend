---
source: tests/e2e/specs/journeys/cu35-a-faulty-item-is-replaced.cy.ts
source_sha256: 918d3491cc6603713275b86509655a360896c2da4b575ad335f724be510e61b3
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:00:19.419047+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu35-a-faulty-item-is-replaced.cy.ts

## Purpose
Cypress end-to-end journey "CU35 · A faulty item is replaced". A customer with a delivered order reports a defective item and asks for a replacement instead of a refund. Support approves, and the warehouse receives the return with the replacement option preselected. No money moves, the same order reopens for fulfillment, and the replacement ships and is delivered. The file declares `requires-module: account, delivery, inventory, orders, payments, returns`.

## Key elements
- **`OrderLike`, `PaymentLike`, `ReturnLike`**: local interfaces that type only the API fields this story reads (order status and items, `amountRefunded`, and a return's `id`, `status`, `preferredRemedy`, `remedy` and `refundAmount`).
- **`describe('CU35 · …')` / `beforeEach`**: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **The single `it`**: runs the whole journey in five `cy.step` stages:
  1. **Customer request.** The `user` opens the return form on the `order.deliveredTwoLines` subject, picks the first line and "Defective goods", sees the guarantee-extension text, and chooses replace. The test intercepts `POST **/returns` and asserts the request carries `preferredRemedy: 'replace'` and the response is 201 with the same value.
  2. **Approval and receipt.** `support` approves through the API. `warehouse` opens the return page, sees "Replace it" shown as the preferred remedy, sees no deduction field, finds the replace option already checked, and receives the return.
  3. **Closure checks.** The return is `closed`, its remedy is `replace` and its refund amount is 0. The payment's `amountRefunded` is 0. The order is back to `processing`. The user gets a mail "Your replacement is on its way".
  4. **Replacement shipping.** The test finds an `open` or `in_progress` fulfillment order and posts a shipment with tracking code `TRK-CU35-A`. It then delivers the shipped shipment. `eventually` polls until the order is `delivered`.
  5. **Guarantee.** The customer can open a return request again.

## Relationships
Imports `eventually`, `orderMailTo` and `paymentOfOrder` from `tests/support/e2e/steps.ts`:
- `eventually` polls the order until it reaches `delivered`.
- `paymentOfOrder` fetches the order's payment as `admin`.
- `orderMailTo` checks the mail sent to the user.

The `cy.*` custom commands used here (`restore`, `subjectId`, `apiAs`, `loginAs`, `switchUser`, `pickOption`, `step`) are not defined in this file.

## Notes
- Money and status are read from the API, never summed from the page.
- The UI is used for the customer and warehouse actions. Support approval and the shipping and delivery steps go through the API.
- The order has a second line that already shipped. The reopened order therefore reads `in_progress` rather than `open`, and the test accepts either.
- Intercepted request bodies are `any`, so the test casts them to `ReturnLike`.
- The test relies on `data-test` selectors, and some checkboxes are checked with `force: true`.
