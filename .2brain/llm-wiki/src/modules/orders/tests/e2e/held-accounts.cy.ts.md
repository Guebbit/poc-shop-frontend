---
source: src/modules/orders/tests/e2e/held-accounts.cy.ts
source_sha256: 8c38fb8f58834f844babc9ad1bcf3c2a60f6bdd7e823d8da5beb906adf8772a2
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T11:57:01.676116+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/e2e/held-accounts.cy.ts

## Purpose
Cypress end-to-end spec for the "held accounts" feature, run against the live app. It covers two journeys. In the first, an admin places and then lifts a purchase hold through the UI. In the second, the shop holds an account on its own after repeated buyer cancels, support can see the hold but not lift it, and a moderator can lift it. Nothing seeds a hold, so each test creates the one it reads.

## Key elements
- `CANCELS_THAT_HOLD` (`3`): the shop's hold threshold (`NODE_PURCHASE_HOLD_CANCEL_COUNT`). It caps how many cancels the helper makes.
- `HoldsPage`: the minimal type for a page of `/purchase-holds` results (`items` with `userId` and optional `hold`).
- `isHeld(userId)`: calls `GET /purchase-holds?held=true&pageSize=100` as admin. It returns whether any row matches the user.
- `cancelUntilHeld(userId, productId, cancelsLeft)`: recursive helper that runs as the `user` account.
  - It stops once `isHeld` is true. If it runs out of `cancelsLeft` first, it fails an `expect`.
  - Otherwise it cancels an existing `pending` order. If none exists, it adds the product to the cart, sets the `pickup` shipping method, runs `checkoutAs('user')` and cancels the new order.
  - After each cancel it waits with `eventually(() => isHeld(userId), Boolean)`, because the hold is written asynchronously through an event. It then recurses with `cancelsLeft - 1`.
- `describe('held accounts')`: `beforeEach` visits `/en`, restores state and logs in as `admin`.
  - Test 1 (UI journey): on `/en/sales/held-accounts`, picks the `user` account in the autocomplete (`held-account-picker`) and clicks `held-place`. It confirms the `user-purchase-hold-dialog`, then expects a `row-purchase-hold` row. Clicking `row-lift-hold` removes the row.
  - Test 2 (automatic hold): runs `cancelUntilHeld` using the `product.inStock` subject. It then logs in as `support` and expects the hold row but no `row-lift-hold`. Finally it logs in as `moderator`, lifts the hold and expects the row to go.

## Relationships
- Imports `checkoutAs` and `eventually` from `tests/support/e2e/steps.ts`. `checkoutAs` places the order in the cancel loop. `eventually` polls until the asynchronous hold shows up.

## Notes
- The seed already contains cancels inside the window, so the number of cancels needed is not assumed. The helper re-checks the list after every cancel.
- Once an account is held, its checkout is refused, so the helper never places an order after the hold appears.
- Before switching to `support`, the test visits `/en` and then logs out. The `beforeEach` admin session is still active, and the login page turns away signed-in visitors.
- Selectors use `data-test` attributes.
