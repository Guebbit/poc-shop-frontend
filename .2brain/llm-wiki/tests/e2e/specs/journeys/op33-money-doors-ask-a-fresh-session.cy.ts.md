---
source: tests/e2e/specs/journeys/op33-money-doors-ask-a-fresh-session.cy.ts
source_sha256: aa7fc5e7d0564e65ec9c66811fbcfc79f24199111a57e8f033836e317870e6de
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:15:50.214252+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op33-money-doors-ask-a-fresh-session.cy.ts

## Purpose
Cypress end-to-end journey (OP33) verifying that the shop's "money doors" require a fresh session, meaning a re-auth password dialog. Exporting orders asks after 15 minutes (sensitive window). Cancelling a paid order, recording an offline payment, and cancelling the remainder of a part-shipped order ask after 5 minutes (critical window). A customer cancelling their own order never asks. A manager cancelling their own order does, because the guard checks the role, not the owner. It advances the demo backend's clock, so it is demo-only and requires the `account`, `orders` and `payments` modules.

## Key elements
- `PAST_SENSITIVE_MS` (1,000,000): jump past the 900 s sensitive window.
- `PAST_CRITICAL_MS` (400,000): jump past the 300 s critical window but inside the access token's 600 s life.
- `BANK_REFERENCE`: the transfer reference the moderator types for the offline payment.
- `OrderLike` / `CancellationLike`: minimal types for the order status and return `kind`/`status` fields the test reads.
- `answerAs(role)`: waits for `[data-test=reauth-dialog]`, types the role's real password, submits, and asserts the dialog closes.
- A single `it` with one `describe`; `beforeEach` visits `/en`, restores state, then revisits. The test starts by skipping unless in demo mode and walks through these steps:
  1. Manager export after `PAST_SENSITIVE_MS`: the first `orders/export` call must return 401, and the replay after the password returns 200 with `text/csv`.
  2. Stale manager cancels the paid order `order.paidExpress`: asks, then the order becomes `canceled`.
  3. Customer (`user`) cancels their own `order.awaitingTransfer`: no re-auth dialog, and the order becomes `canceled`.
  4. Moderator records an offline payment on `order.otherPending`: asks, then the order becomes `paid`.
  5. Moderator cancels the remainder of `order.partiallyFulfilled`: asks, then a `cancellation` return with status `closed` appears.
  6. Manager creates an order for `product.rich` (cart, pickup shipping, a new address, checkout) and cancels it: asks, and the order becomes `canceled`.

## Relationships
- Imports `checkoutAs` and `eventually` from `tests/support/e2e/steps.ts`. `checkoutAs` places the manager's own order in the last step. `eventually` polls API reads until the expected order or return state appears.

## Notes
- The first 401 followed by 200 on the export is intercepted with `cy.intercept(...).as('exportOrders')`, and the two `cy.wait` calls are order-sensitive.
- Time travel is cumulative within the run, since the clock moves and the story re-travels before each stale action. A comment notes the staff account has no address on file, so the test creates one for checkout.
- Outcomes are verified through the API rather than only the UI.
