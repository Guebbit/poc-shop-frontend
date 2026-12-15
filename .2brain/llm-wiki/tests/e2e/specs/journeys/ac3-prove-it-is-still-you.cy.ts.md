---
source: tests/e2e/specs/journeys/ac3-prove-it-is-still-you.cy.ts
source_sha256: a89aee930808811c39e8a51100f845a8876f3823721f045bbdf6913833cafaf1
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:47:25.416900+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac3-prove-it-is-still-you.cy.ts

## Purpose
A Cypress end-to-end journey (tagged `@smoke`) for acceptance criterion AC3, "Prove it's still you". It checks that checkout and the account data export ask for a recent password proof. A customer whose login is too old sees a re-auth dialog instead of a plain failure. The test moves the demo backend's clock with `cy.travel`, so it only runs against the demo backend. It is skipped otherwise via `cy.skipUnlessDemo()`. The file header declares `requires-module: account, cart, delivery, inventory, orders, payments, products`.

## Key elements
- `PAST_CRITICAL_MS` (400,000 ms): past the backend's critical re-auth window (`NODE_REAUTH_TIME_CRITICAL`, 300 s) but inside the access token's 600 s life. Used for checkout.
- `PAST_SENSITIVE_MS` (1,000,000 ms): past the sensitive window (`NODE_REAUTH_TIME_SENSITIVE`, 900 s). The access token has lapsed too, so a session refresh happens first. Used for export.
- `answerDialog(password)`: types into `[data-test=reauth-dialog-password] input` and clicks `reauth-dialog-submit`.
- `answerWithCustomerPassword()`: reads the `user` account's real password when the step runs, then calls `answerDialog`.
- A single `it` runs the whole flow:
  1. Log in as `user`, add the `product.rich` product to the cart, choose pickup shipping, and travel past the critical window.
  2. Checkout returns 401 and the re-auth dialog appears.
  3. A wrong password shows a field error that doesn't contain "Unprocessable Entity", and the dialog stays open.
  4. Cancel closes the dialog and keeps the cart item. `cart-checkout-error` is non-empty and doesn't say "Unauthorized".
  5. Retrying checkout gives 401 again. The right password then gives 201 and `#order-target` appears.
  6. After travelling past the sensitive window, the profile export gives 401 and the dialog appears.
  7. Cancel closes the dialog and `profile-export-data-error` is non-empty and not "Unauthorized".
  8. Retrying and entering the right password gives 202 and the dialog disappears.

## Relationships
- Imports `addToCartFromStorefront` from `tests/support/e2e/steps.ts` and uses it to put a product in the cart from the storefront.

## Notes
- The test also relies on custom Cypress commands defined elsewhere and not visible here (for example `cy.travel`, `cy.loginAs`, `cy.accountOf`, `cy.skipUnlessDemo`, `cy.step`).
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The 401 and then 201/202 pattern relies on `cy.intercept` aliases (`@checkout`, `@export`). Each aliased request is awaited twice: once for the rejected attempt and once for the retry that succeeds.
- The test asserts that error messages are the API's own wording, not generic ones such as "Unauthorized" or "Unprocessable Entity".
