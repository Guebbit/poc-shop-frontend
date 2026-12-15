---
source: tests/e2e/specs/journeys/ac7-delete-account-with-open-orders.cy.ts
source_sha256: 7864f519c5fef87a75071614bb7c5b5f786f30fed3c55f4c564c46f4b168ae34
context_sha256: 66e3ee6968fdab2dc1e09b904cb7f7303640385cb92786cbcf34251569f3a792
generated_at: 2026-12-14T13:48:46.475471+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac7-delete-account-with-open-orders.cy.ts

## Purpose
A Cypress end-to-end journey (AC7) for a customer deleting their account while orders are still open. It checks that the account locks immediately and is erased once the grace period expires. It also checks the retention rules. A paid order is an invoice, so it is detached from the person but stays intact and staff can still ship it. An unpaid order is not an invoice, so its personal details are scrubbed by the next sweep. The test is demo-only and requires the `account`, `delivery` and `orders` modules, plus the demo outbox for the two mails.

## Key elements
- `PAST_THE_GRACE_MS`: 32 days in ms, which is past the longest grace the knob allows (31 days). Used with `cy.travel` so the purge finds the account due.
- `TRACKING_CODE`: `TRK-E2E-AC7`, typed by staff when shipping the express order.
- `OrderLike` / `ProductLike`: minimal types for the order fields and the product `available` count the test reads.
- `readAsStaff(orderId)`: fetches `/orders/:id` as `admin` via `cy.apiAs` and asserts it is non-null.
- `availableAsStaff(productId)`: fetches `/inventory/levels/:id` as `admin` and returns `available`.
- The single `it` runs this flow:
  1. It reads the seeded `order.paidExpress` (status `paid`, has an owner) and `order.awaitingTransfer` (status `pending`), and notes the free stock.
  2. As `user`, it deletes the account from `/en/profile` and lands on `#home-page`. The `account.deletion-scheduled` mail is checked.
  3. It travels past the grace and runs the `reap-scheduled-deletions` job, expecting `result.purged` to equal 1. It checks the `account.deleted` mail and that login now fails.
  4. The unpaid order's reservation is back on the shelf (free stock plus the order quantity).
  5. The paid order has no `userId` but is still `paid`.
  6. As `admin`, it starts the order and ships it with the tracking code, and the order ends as `shipped`.
  7. It runs the `reap-orders` job. The unpaid order loses its owner and its email changes. The paid order keeps its email and shipping `fullName`.

## Relationships
- Imports `shipTheOpenGroup` from `tests/support/e2e/steps.ts` to fill in the tracking code and ship the open shipment group.
- `src/modules/cart/tests/cart-view.spec.ts` and `src/modules/orders/tests/orders-list-view.spec.ts` are graph neighbors, but this file shows no direct import or call to either. Any link is likely through shared seeded data or UI, which the file does not state.

## Notes
- `cy.skipUnlessDemo()` skips the test outside demo deployments, because `cy.travel` and `cy.runJob` need the job lever, which a live deployment does not mount.
- The test relies on custom Cypress commands that are used here but not defined in this file: `cy.restore`, `cy.skipUnlessDemo`, `cy.step`, `cy.subjectId`, `cy.loginAs`, `cy.accountOf`, `cy.emailTo`, `cy.travel`, `cy.runJob` and `cy.apiAs`.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again to reset to the seeded state.
- Selectors use `data-test` attributes: `profile-delete-account`, `app-dialog-confirm`, `login-error`, `mark-started`, `shipment-tracking`.
