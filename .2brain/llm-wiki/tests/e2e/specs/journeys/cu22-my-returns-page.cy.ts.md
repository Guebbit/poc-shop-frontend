---
source: tests/e2e/specs/journeys/cu22-my-returns-page.cy.ts
source_sha256: b7b110415eca7b2003d285cf70932710d15715edbf9298239aad0d457857120f
context_sha256: 222352738f82baf32ab80c00ce6bcb8f7732aaa480ba1fd8d3812ec309952cbd
generated_at: 2026-12-14T13:56:45.031443+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu22-my-returns-page.cy.ts

## Purpose
Cypress end-to-end journey "CU22" that checks the customer's "My returns" page shows where each return stands. It covers listing, filtering by status and reason, opening each return's detail page, and linking back to the related order. The file declares `requires-module: account, orders, returns`.

## Key elements
- **Constants**: `DECLINE_REASON` / `DECLINE_REASON_TEXT` / `DECLINE_MESSAGE` describe support's decline (code, the text the customer reads, and free-text message). `DEDUCTION` (3) and `DEDUCTION_CENTS` are the handling deduction the warehouse keeps. `SEEDED_CANCELLATIONS` (1) is the closed cancellation the seed already holds, which the list counts but the story doesn't name.
- **`ReturnLike`, `OrderLike`, `PaymentLike`**: minimal interfaces for the API response fields the test reads.
- **`filterReturnsBy(filter, label)`**: picks an option in `filter-status` or `filter-reason` using `cy.pickOption`, then clicks `search-submit`.
- **`listShows(ids, others)`**: asserts the number of `return-open` links, and that each expected id appears as a link whose `href` ends in `/returns/<id>`. It matches by address, not position.
- **`linesMatchTheOrder(returnId)`**: fetches the return and its order through `cy.apiAs`. It checks the page's `return-line` count, that each line's `unitPrice` equals the order item's product price, and that the quantity is shown as `× n`.
- **The single `it` test** runs these steps:
  1. Support declines the seeded `return.requested` through the API, with a reason and message.
  2. The customer withdraws from `order.deliveredRecent` through the UI. The warehouse then receives that return with a handling deduction.
  3. The list shows all returns (3 plus the seeded cancellation).
  4. The status filter is checked with Declined, Requested and Approved. Approved gives the empty state.
  5. The reason filter is checked, then combined with status. `search-reset` restores the full list.
  6. The declined return's page shows the reason and message, has no approve or receive actions, matches its order, and passes an a11y check.
  7. The unanswered return shows no decision and no refund.
  8. The received withdrawal shows the deduction and a refund equal to the amount paid minus the deduction.
  9. The order link leads back to an order page that shows the return, and its return link leads back to the return.

## Relationships
- `tests/support/e2e/steps.ts`: provides `centsOf` (reads a selector's money value in cents), `cents` (parses displayed text to cents) and `paymentOfOrder` (fetches the order's payment, used to compute the expected refund).
- `scripts/e2e/cents.ts`: not imported directly. It is a graph neighbor, presumably the money-in-cents helper behind the cents utilities.

## Notes
- The whole-order withdrawal can only be opened through the UI, so it is created as a customer would. The two defective returns are seeded, and support and the warehouse act through the API.
- `opened.id` and `opened.paid` are filled in asynchronously. Later steps read them inside `cy.then(...)` so they are evaluated when the command queue reaches them, not when the queue is built.
- Seeded subjects are looked up with `cy.subjectId` (`return.requested`, `return.requestedSecond`, `order.deliveredRecent`).
- The test visits `/en`, calls `cy.restore()`, then visits `/en` again before each run.
