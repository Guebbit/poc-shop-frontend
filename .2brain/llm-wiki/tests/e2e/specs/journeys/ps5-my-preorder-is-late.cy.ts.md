---
source: tests/e2e/specs/journeys/ps5-my-preorder-is-late.cy.ts
source_sha256: 04faff35929f0cbfc40db0cde2d67624dd767a5c6b1e15e5c0d685a06dd35197
context_sha256: 326cd4685141cf07152a73fcdae0df8f42eae6974be10d7dd7c4803b7a361fcd
generated_at: 2026-12-14T14:20:31.431637+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ps5-my-preorder-is-late.cy.ts

## Purpose
A Cypress end-to-end "journey" (PS5) that follows a customer's view of a late preorder. Two preorders of the same product are paid for, the release date slips, and the sweep later flags them as late. The test checks that the buyer is only told, never asked anything, and that staying silent never cancels an order. It runs in demo mode only, since it uses clock jumps and manually triggered jobs. The staff board, refund amounts, credit notes and post-cancel mails are explicitly out of scope (covered by PS4 and the cancel tests).

## Key elements
- `// requires-module:` header: lists the modules the journey needs (account, cart, delivery, inventory, notifications, orders, payments, products).
- `DAY_MS`: one day in milliseconds, used for `cy.travel` clock jumps.
- `OrderLike`: minimal `{ status: string }` shape for the order API responses.
- `buyAndPay(productId)`: clears the cart, adds one unit, selects the `pickup` shipping method, checks out, pays with `Card that pays`, waits for "Succeeded", and returns the new order id from the URL.
- `mailedToCustomer(subject)`: looks up the `user` account's email and waits for a mail matching the subject. It matches by subject alone because preorder notices name the product, not the order.
- `describe('PS5 · My preorder is late')`: `beforeEach` skips unless demo mode, then visits `/en`, restores state and revisits `/en`. It has one `it` that runs these steps:
  1. Creates a preorder (release in 10 days, limit 5) and buys two orders. Each order page shows awaiting-stock and an expected date, with no `confirm-wait`.
  2. An editor moves the release date to 24 days out. The customer is mailed "Part of your order will arrive later than planned", and the order shows a last-notice and timeline entries `release_date_moved` and `delay_notice_sent`.
  3. The clock moves 25 days and the `sweep-preorders` job runs. The customer is mailed "Part of your order is late", and the notifications bell lists at least 2 targets. The order pages show no consent or answer-by prompt, no `confirm-wait`, and an available `order-cancel`.
  4. The first buyer cancels via the order page and the dialog, and the test polls until the API reports `canceled`.
  5. The clock moves another 31 days and the sweep runs again. The second order is still not canceled and still shows awaiting-stock.

## Relationships
- `scripts/e2e/mail-message.ts`: supplies `mailMentions`, used as the predicate passed to the mail-waiting command in `mailedToCustomer`.
- `tests/support/e2e/steps.ts`: supplies `eventually` (polls the order API until canceled), `idFromLocation` (reads the order id after payment), `preorderOnSale` (creates the preorder product) and `releaseDateIn` (builds the moved release date).

## Notes
- The test is demo-only and depends on the clock jump (`cy.travel`) and the job lever (`cy.runJob('sweep-preorders')`). Jobs do not run on their own.
- It also relies on custom Cypress commands defined elsewhere (`apiAs`, `loginAs`, `accountOf`, `emailTo`, `payWith`, `goToCart`, `restore`, `skipUnlessDemo`, `step`, `travel`, `runJob`).
- It asserts absence as much as presence: `fulfillment-order-consent`, `fulfillment-order-answer-by` and `confirm-wait` must not exist at any stage.
- The cancel check polls via `eventually` because the status change is asynchronous. The "not canceled" check on the second order is a single assertion, made after the second sweep.
- `cy.loginAs('user')` is called again after each clock jump, presumably to keep the session valid.
