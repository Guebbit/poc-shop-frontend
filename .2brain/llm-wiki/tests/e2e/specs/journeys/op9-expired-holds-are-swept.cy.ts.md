---
source: tests/e2e/specs/journeys/op9-expired-holds-are-swept.cy.ts
source_sha256: fc6bd26f9970fc5549a5f429e00ac729988ed04b2c1aeb5f993c5095605ccf8f
context_sha256: 326cd4685141cf07152a73fcdae0df8f42eae6974be10d7dd7c4803b7a361fcd
generated_at: 2026-12-14T14:19:22.491269+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op9-expired-holds-are-swept.cy.ts

## Purpose
A Cypress end-to-end "journey" (OP9) covering expired stock holds. A customer checks out by card and never pays, the 30-minute hold runs out, and the admin presses the sweep button on the stock page. The test checks that the order is canceled, the units return to the shelf, the ledger records an `expire` movement, and the customer is mailed the reason and can no longer pay. It is demo-only: time is advanced by moving the backend clock, and no job runs on its own, so the admin's button is the trigger.

## Key elements
- `PAST_CARD_HOLD_MS` – 31 minutes in ms, just past the default card hold (`NODE_RESERVATION_TTL_MINUTES`, 30).
- `OrderLike` / `ProductLike` – minimal types for the fields the test reads (`status`, `available`).
- `describe('OP9 · Expired holds are swept')` – the single suite. `beforeEach` skips unless demo mode, then visits `/en`, runs `cy.restore()`, and visits `/en` again.
- The single `it` runs these steps:
  1. Creates its own product (`onHand: 5`). The sweep releases every expired hold, so a seeded product's shelf would also gain units from the seed's unpaid orders.
  2. The user adds the product to the cart and checks out with `pickup`. The test asserts that the pay form and payment deadline are present and that the available count dropped.
  3. `cy.travel(PAST_CARD_HOLD_MS)`, then the admin clicks `sweep-submit` and confirms the dialog. The test waits for the intercepted `POST **/inventory/reservations/sweep` to return 200, so it does not read the order while the sweep is still running.
  4. Asserts the order is `canceled` and that `available` is back to its pre-checkout value.
  5. Filters the movements ledger by reason `expire` and expects at least one `movement-reason` row.
  6. Waits for an email to the user mentioning "payment not completed", then checks the order page. `payment-submit` and `order-cancel` are absent and `order-payment-status` exists.

## Relationships
- `tests/support/e2e/steps.ts` – supplies `addOpenProductToCart` and `idFromLocation`. The latter reads the order id from the page URL after checkout.
- `scripts/e2e/mail-message.ts` – supplies `mailMentions`, the predicate used to match the notification mail by its text.

## Notes
- The file header declares `requires-module: account, cart, inventory, orders, payments, products`.
- Custom Cypress commands are used but not defined here: `skipUnlessDemo`, `restore`, `createProduct`, `loginAs`, `switchUser`, `apiAs`, `step`, `goToCart`, `checkoutWith`, `travel`, `accountOf`, `emailTo`.
- Stock is checked through the admin API (`/inventory/levels/:id`) with `.should(...)` callbacks, which retry until they pass.
- The sweep is awaited via an intercept alias because the order is read straight afterwards, and a loaded machine could otherwise race it.
