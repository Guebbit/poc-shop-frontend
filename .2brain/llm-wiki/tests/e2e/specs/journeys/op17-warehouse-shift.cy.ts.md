---
source: tests/e2e/specs/journeys/op17-warehouse-shift.cy.ts
source_sha256: ecbad7a0f4cf81e1fa512687d1c60b770fa5ef39b321889bfaceab08ab06c736
context_sha256: 844fe2ac39aca4cb907cec86f265ba9c0c8107864ed0e4263cf8b4c706fc12a8
generated_at: 2026-12-14T14:12:12.235158+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op17-warehouse-shift.cy.ts

## Purpose
A Cypress end-to-end journey ("OP17 · A warehouse shift") that walks a warehouse-role user through its day: receiving stock, shipping an order with a tracking code, delivering it, closing a digital order by hand, and receiving a returned parcel while keeping a deduction. It also checks that the warehouse sees only what it may use. It reads every order but edits none, cannot answer return requests, and has no stock sweep. The file declares `// requires-module: account, delivery, inventory, orders, products, returns`.

## Key elements
- `TRACKING_CODE` (`TRK-E2E-OP17`): the code typed into the ship form and later searched for in the customer's mail.
- `DEDUCTION_CENTS` (300): the amount the warehouse keeps back on the return. It is typed into the form as `3.00`.
- `OrderLike`, `ReturnLike`, `PaymentLike`: minimal interfaces for the API response fields the test reads.
- `aPaidDigitalOrder()`: API-only setup. The `user` adds the `product.digital` subject to the cart and checks out, then the `admin` records a cash payment. It yields the order id.
- The single `it` runs these steps in order:
  1. **Background setup.** Creates the paid digital order. Opens a `withdrawal` return on the `order.deliveredRecent` subject via the API.
  2. **Menu.** Logs in as `warehouse`. The admin menu must include `/en/inventory` and exclude `/users`, `/tasks`, `/locales`, `/audit`, `/admin` and `/api-keys`. `/en/users` and `/en/api-keys` are turned back.
  3. **Orders list.** `/en/sales/orders` shows the user-id and email filters.
  4. **Stock receipt.** Creates a product with 1 on hand, receives 4 through the UI, and checks that `/inventory/levels/{id}` reports `available` of 5. The sweep button must not exist.
  5. **Express order.** For `order.paidExpress`: no edit door and no cancel button, and the server refuses a warehouse cancel (403 or 404). The warehouse then starts, ships with the tracking code and delivers the order. The edit page is turned back, and the customer is mailed the tracking code.
  6. **Digital order.** After start there is no ship button. The warehouse uses `mark-fulfilled`, and the order becomes `delivered`.
  7. **Return.** There are no approve or decline controls. The warehouse receives the return with the deduction. The return becomes `closed`, and the displayed refund equals the payment minus the deduction.
  8. **Customer view.** After `switchUser('user')`, the closed return shows its refund and no staff action buttons.

## Relationships
- `tests/support/e2e/steps.ts`: supplies `adminMenuLinks`, `centsOf`, `checkoutAs`, `isTurnedBack` and `paymentOfOrder`.
- `tests/support/e2e/harness.ts`: supplies `loginDevice` and `requestAsDevice`, used to send the warehouse's own cancel request and assert the server refuses it.
- `scripts/e2e/mail-message.ts`: supplies `mailMentions`, the predicate passed to the mail-lookup step to find the tracking-code mail.
- `src/modules/cart/tests/guest-cart.property.spec.ts`: no interaction is visible in this file.

## Notes
- It relies on custom Cypress commands defined elsewhere: `cy.restore`, `cy.step`, `cy.apiAs`, `cy.loginAs`, `cy.switchUser`, `cy.subjectId`, `cy.createProduct`, `cy.accountOf` and `cy.emailTo`. It also relies on seeded subjects (`product.digital`, `order.deliveredRecent`, `order.paidExpress`).
- The page is visited, state is restored, then the page is visited again in `beforeEach`.
- The test uses a withdrawal return because the file's header says a withdrawal is born approved and is the only return the warehouse may deduct from. A faulty-item return falls under the guarantee, which takes no deduction.
- The test is one long scenario, so a failure in an early step stops all later checks.
