---
source: tests/e2e/specs/journeys/n1-withdraw-before-dispatch.cy.ts
source_sha256: 075905be5f5dd553133beec8df717c52e7ce02909ec2cac1bc4bdb264f4a851b
context_sha256: 85ebc35f1b3c06571f031e68d1c9e82aa0f4a02b7f9e440eb5ca307ebad23d54
generated_at: 2026-12-14T14:09:40.884931+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/n1-withdraw-before-dispatch.cy.ts

## Purpose
Cypress end-to-end journey "N1 · Withdraw before dispatch" (tagged `@smoke`). It covers a customer who pays by card and then uses the EU withdrawal button (Consumer Rights Directive Art. 11a) while the order is still in the shop. The button asks for confirmation, then cancels the order, refunds the full charge including delivery, restores stock and sends an acknowledgement mail. The file also covers how the button behaves with made-to-order products. The header notes that before dispatch the recorded return is created already closed and with no lines. After dispatch the return is approved instead, and that case is covered by N2.

## Key elements
- **Module requirements comment** (`requires-module: account, cart, delivery, inventory, orders, payments, products, returns`): lists the backend modules the journey depends on.
- **`PaymentLike`** (interface): the slice of a payment the test reads (`displayStatus`, `status`, `amount`, `amountRefunded`).
- **Test 1, "asks twice, cancels the paid order, refunds it whole and gives the stock back"**:
  - Records the admin-visible inventory level of `product.barebones` before buying, then buys it with standard shipping and records the cart total.
  - Pays with the "Card that pays" option.
  - Checks that the first click on the withdraw button only opens the confirm dialog and leaves the order `paid`.
  - After confirming, checks that the order is `canceled` and the cancel and withdraw buttons are gone.
  - Waits until the payment's `displayStatus` is `refunded` and `amountRefunded` equals the cart total.
  - Checks that the order page lists exactly one return, labelled "Closed". The API returns one return with `reason: 'withdrawal'` and `status: 'closed'`. The return page shows "No goods are expected back".
  - Checks that the admin-visible stock is back to its starting level.
  - Checks that a mail to the user mentions the order number and "withdraw".
- **Test 2, mixed order**: buys `product.barebones` and `product.noWithdrawal` (a made-to-order product). The withdraw button is enabled, and withdrawing cancels the whole order.
- **Test 3, made-to-order-only order**: the withdraw button is disabled. `withdraw-blocked-reason` contains "made to your specifications", and a `withdraw-blocked-contact` element exists.
- **`beforeEach`**: visits `/en`, calls `cy.restore()`, then visits `/en` again.

## Relationships
- **`tests/support/e2e/steps.ts`**: supplies the shared step helpers: `addOpenProductToCart`, `cents`, `centsOf`, `eventually`, `idFromLocation`, `orderNumberShown`, `searchAndOpenProduct` and `paymentOfOrder`. It does not define the custom `cy.*` commands used here (`step`, `loginAs`, `apiAs`, `payWith`, `emailTo` and others). Those come from elsewhere.
- **`scripts/e2e/mail-message.ts`**: provides `mailMentions`, which matches the captured email against the order number and the word "withdraw".
- **`scripts/e2e/cents.ts`**: not imported directly. The `cents`/`centsOf` helpers used here come through `steps.ts`.

## Notes
- The first test reads stock through the admin API (`/inventory/levels/:id`) because a shopper only sees an "In stock" flag, not the count.
- The refund and stock release are asynchronous responses to the cancel. The test handles this with `eventually(...)` for the refund and Cypress's retrying `.should` for the stock level.
- The withdrawal is expected to be allowed on a mixed order but blocked when every line is made to order.
