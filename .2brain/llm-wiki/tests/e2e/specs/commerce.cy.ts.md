---
source: tests/e2e/specs/commerce.cy.ts
source_sha256: de8977128115e73df5e1e0884160230b83922a6aafd3f6cf70e0294498756942
context_sha256: f897f334849c84ef7a374bfcc850ba25eb845995d0a43feeabfe2cfc34600962
generated_at: 2026-12-14T13:42:26.428055+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/commerce.cy.ts

## Purpose
Cypress end-to-end spec covering the money and logistics side of the app. A customer chooses shipping, is declined, pays, and cancels a paid order. An admin ships a paid order through the shipment panel, marks it delivered, and checks the inventory ledger. It requires the modules `cart, delivery, inventory, orders, payments, products`.

## Key elements
- **`correctStatusTo(label)`**: local helper. It uses the `override:Order` door on the order edit page. It picks the status option, types a reason, clicks the override button, and waits for "Order status corrected." The walk uses it to move a paid order to `processing`.
- **`describe('Commerce')`**: its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Test 1, customer path**:
  - Logs in as `user`, adds a product to the cart, and checks out with `express`.
  - The order page must show "Express" shipping.
  - Pays with a declined card. The form and cancel button stay, so the order is still pending.
  - Pays with the 3-D Secure card. The status becomes "Awaiting your bank", then `payment-finish` leads to "Payment received" and "Succeeded".
  - Cancels the now-paid order through the app's own confirm dialog and expects "Order cancelled".
- **Test 2, admin path**:
  1. The customer buys with `standard` shipping and pays with "Card that pays".
  2. The order id is read from the URL.
  3. The spec logs out, logs in as `admin`, and opens `/en/orders/{id}/edit`.
  4. The spec calls `correctStatusTo(/processing/i)`.
  5. It ships via `shipTheOpenGroup('TRK-E2E-0001')` and checks the tracking text and "Shipped" status.
  6. In demo profile only, it reads `GET {apiUrl}/__test/emails` and expects a `delivery.shipment-shipped` email whose `lines` include `TRK-`.
  7. It clicks `mark-delivered`, expects "Delivered", and expects the button to disappear.
  8. It opens `/en/inventory`, records a receipt, and checks the first movement row. The reason is "Received", the delta column contains "+", and the reserved column is `0`.

## Relationships
- `tests/support/e2e/scenario.ts`: supplies `seedAccount`, used to get the `user` account's email and confirm it is no longer shown after logout.
- `tests/support/e2e/steps.ts`: supplies `shipTheOpenGroup`, which performs the shipment-panel shipping step with a tracking code.
- Custom Cypress commands are used but not imported here: `loginAs`, `logout`, `restore`, `navigateTo`, `navigateViaMenu`, `filterByNarrowestCategoryOf`, `goToCart`, `checkoutWith`, `payWith`, `pickOption`.

## Notes
- Each `it` builds its own state and never reloads mid-arc, so nothing depends on a store surviving a page load (same discipline as `journey.cy.ts`).
- A pending order can only be canceled, and `paid` is reached only through the payment flow. For that reason the admin test has the customer pay for real before shipping.
- The email check is skipped when `liveProfile === true`. The outbox endpoint exists only under `NODE_DEMO=true`. The rest of the test still runs live. The check is deliberately an inline guard rather than `cy.skipUnlessDemo()`.
- The override step needs no `ReauthDialog` because `loginAs` has just re-authenticated, which is inside the `stepUp: critical` window.
- The test logs out before `loginAs('admin')` because an authenticated visit to `/login` redirects away.
- The cancel confirmation is the app's own dialog (`app-dialog-confirm`). Cypress auto-accepts only browser dialogs.
