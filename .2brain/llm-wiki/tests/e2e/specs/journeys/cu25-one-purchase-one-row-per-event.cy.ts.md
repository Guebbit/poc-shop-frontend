---
source: tests/e2e/specs/journeys/cu25-one-purchase-one-row-per-event.cy.ts
source_sha256: 9dca8f4b99e91cb8d3afe3db0e774b0770529a5b39aaa502ecc6796664584b72
context_sha256: a548e8cb8ff3a39052bc6eb6339b02b833925c7be822e02425f0e964499ffa21
generated_at: 2026-12-14T13:57:27.962537+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu25-one-purchase-one-row-per-event.cy.ts

## Purpose
A Cypress end-to-end journey (CU25) that checks one purchase leaves exactly one Umami analytics row per event. A consenting customer buys a product, the first card is declined, a retry pays, and the customer then cancels the order. The backend emits all five event names. This frontend emits none, so a delta of one cannot come from the browser, and a delta of two would mean the backend emitted twice. It runs against the live profile only.

## Key elements
- `EVENTS`: the five event names the story produces: `order_created`, `checkout_completed`, `payment_declined`, `payment_succeeded`, `order_canceled`.
- `describe('CU25 …')` with `beforeEach`: calls `cy.skipUnlessLive()` because the demo profile has no Umami. Then it visits `/en`, runs `cy.restore()`, and visits `/en` again.
- The single test, "records each step of a declined, paid and canceled purchase exactly once":
  1. Sets `since` to 60 seconds before the test starts. The test enables `analyticsConsent` through `PATCH /account` as `user`. It then reads baseline counts with `umamiSession()` and `eventCounts()`.
  2. Logs in, adds a product to the cart, picks the `pickup` shipping method (no address needed), and checks out.
  3. Pays with "Card the issuer declines" and expects the payment panel error. It then pays with "Card that pays" and expects the status to contain "Succeeded".
  4. Cancels the order and confirms the dialog.
  5. Calls `waitForEvent` for each event until its count is at least the baseline plus one. It then re-reads the counts and asserts each delta is exactly 1.

## Relationships
- `tests/support/e2e/steps.ts`: supplies `addToCartFromStorefront`, used to put a product in the cart.
- `tests/support/e2e/umami.ts`: supplies `umamiSession`, `eventCounts` and `waitForEvent`, used to read baseline counts, wait for each event, and read the final counts.
- It also uses custom Cypress commands (`skipUnlessLive`, `restore`, `apiAs`, `loginAs`, `goToCart`, `payWith`, `step`). Their definitions are not in this file.

## Notes
- The header declares `requires-module: account, cart, delivery, inventory, orders, payments, products`.
- Counts are measured as a delta from the story's start, so rows written earlier by other specs don't matter. The file points to `analytics.cy.ts` for the reasoning.
- It waits for at least one new row of each event before asserting exactly one. Waiting for a count to stop rising can't be told apart from a second write that hasn't landed yet.
