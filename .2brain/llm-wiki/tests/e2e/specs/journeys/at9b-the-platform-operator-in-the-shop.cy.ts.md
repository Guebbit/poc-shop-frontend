---
source: tests/e2e/specs/journeys/at9b-the-platform-operator-in-the-shop.cy.ts
source_sha256: 6206b3a08f2f85c5053a9c179c484a2cb0df16e42ab44045ea73b7bcf9babc0d
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:52:55.979432+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at9b-the-platform-operator-in-the-shop.cy.ts

## Purpose
Cypress end-to-end journey "AT9b · The platform operator in the shop", the shop half of AT9. It checks that the platform operator, who has no shop membership, is turned back from the staff pages (inventory and sales) but can still use the shop like an ordinary customer. That means it has a basket and an empty order list.

## Key elements
- **`describe('AT9b · …')`**: the single suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **Test "the operator is turned back from the staff pages and shops like anyone"**:
  1. Logs in with `cy.loginAs('operator')`.
  2. Calls `isTurnedBack('/en/inventory')`, which covers a hand-typed URL.
  3. Asserts that `[data-test=pinned-Cart]` exists.
  4. Intercepts `POST **/orders/search` as `ordersSearch`, visits `/en/orders` and waits for the intercept. It then asserts that no `[data-test=list-row]` exists.
  5. Calls `isTurnedBack('/en/sales/orders')`.
- **Header comment `// requires-module: account, cart, inventory, orders`**: declares the modules the spec needs.

## Relationships
- Imports `isTurnedBack` from `tests/support/e2e/steps.ts`. The spec uses it to assert that a staff URL turns the user back. Its implementation is not shown here.

## Notes
- The spec is the "b" half of AT9. Its description says the operator's non-shop side is covered elsewhere, but that file is not named here.
- The orders check waits on the search request before asserting the list is empty, so the assertion doesn't run before the data loads.
- `cy.restore`, `cy.loginAs` and `cy.step` are custom Cypress commands used here but not defined in this file.
