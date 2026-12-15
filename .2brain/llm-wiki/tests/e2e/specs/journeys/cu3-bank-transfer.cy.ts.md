---
source: tests/e2e/specs/journeys/cu3-bank-transfer.cy.ts
source_sha256: d4bd5c4303f11ff68dd8c5f809bd16299b8ac137972ee00acf9489df1a90e046
context_sha256: 326cd4685141cf07152a73fcdae0df8f42eae6974be10d7dd7c4803b7a361fcd
generated_at: 2026-12-14T13:58:58.013138+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu3-bank-transfer.cy.ts

## Purpose
A Cypress end-to-end journey ("CU3 · Bank transfer, both sides", tagged `@smoke`). A customer checks out by bank transfer and sees where to send the money. An admin finds the order by the transfer reference and records the payment. The customer then reloads the order and sees it as paid. The story treats the reference as the one handle shared by customer screen, admin search and email. It confirms no card payments, so card budgets are untouched. The header declares `requires-module: account, cart, delivery, inventory, orders, payments, products`.

## Key elements
- `HOLD_HOURS` (168): expected stock-hold duration, matching `NODE_BANK_TRANSFER_HOLD_HOURS`. It is used in the UI text `reserved for 168h` and in the pay-by check.
- `TransferAction`: the slice of the payment's `nextAction` the test reads (`beneficiary`, optional `bic`, `payBy`).
- `BANK_REFERENCE` (`E2E-CU3-0001`): the offline reference the admin types when recording the transfer.
- `shownWithoutSpaces(selector)`: returns an element's text with all whitespace removed. This lets grouped IBAN and RF references be compared as raw characters.
- The single `it` runs these steps in order:
  1. **Customer checkout:** logs in as `user`, adds `product.rich`, picks `pickup` shipping and the `bank_transfer` payment method. It asserts the hold-hours text, then checks out.
  2. **Instructions:** asserts the instructions panel, IBAN, reference and deadline are shown. It fetches `/orders/{id}/payments` and `/orders/{id}` through the API. It checks that beneficiary and BIC match the payment's `nextAction` (BIC absent from the UI when absent from the payment). It checks that `payBy` minus `createdAt` is about 168h, within 2 minutes. It verifies that the copy buttons put the IBAN and reference on the clipboard.
  3. **Mail:** checks that the "Complete your order by bank transfer" email mentions both the reference and the IBAN.
  4. **Admin:** switches to `admin`, filters orders by awaiting transfer and finds the row. It searches by reference, lands on `/orders/{id}/edit`, and records the offline payment with `BANK_REFERENCE`. It then checks the order has left the awaiting-transfer list. The seeded `order.awaitingTransfer` subject still appearing proves the filter loaded.
  5. **Customer verification:** logs back in and waits for a "Payment received" email. It reloads the order and checks that the instructions panel is gone, the offline payment detail shows `BANK_REFERENCE`, and the invoice download exists. It checks the API status is `paid`.

## Relationships
- `tests/support/e2e/steps.ts`: supplies `addToCartFromStorefront` (adds the product from the storefront) and `idFromLocation` (reads the order id from the current URL).
- `scripts/e2e/mail-message.ts`: supplies `mailMentions`, the predicate used to match emails and to check the mail body for the IBAN.

## Notes
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. The restore starts each run from seeded state.
- The test relies on seeded subjects (`product.rich`, `order.awaitingTransfer`).
- The pay-by assertion tolerates 120,000 ms around the hold.
- Pickup shipping is chosen deliberately because it needs no address.
- Most of the other steps use custom `cy.*` commands (for example `cy.step`, `cy.loginAs`, `cy.switchUser`, `cy.apiAs`, `cy.emailTo`) that are defined outside this file and its listed neighbors.
