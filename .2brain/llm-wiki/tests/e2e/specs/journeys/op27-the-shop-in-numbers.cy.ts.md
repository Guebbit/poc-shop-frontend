---
source: tests/e2e/specs/journeys/op27-the-shop-in-numbers.cy.ts
source_sha256: 015643ed500e63cc71ba6a0e90e08d633991a0549c1d3ed49b806a4c79119205
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:14:39.512238+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op27-the-shop-in-numbers.cy.ts

## Purpose
Cypress end-to-end journey "OP27 · The shop in numbers". It checks that the manager's stats dashboard reflects a real sale and a real refund: a product shows "sold nothing" until a shopper buys two units and the cash is recorded. After that, the dashboard lists it with two units ordered, links to the product page, and "View orders" leads to that one order. It also covers a refund card, CSV export of revenue, week/month regrouping, and an empty historical period. It requires the modules `account, cart, orders, payments, products, stats`.

## Key elements
- `moneyOf(text)`: parses the first amount with cents (e.g. `1,234.50`) from a stats card's text into a number. Throws if none is found.
- `applyPeriod(from, to)`: clears and types the `stats-from`/`stats-to` inputs, then clicks `stats-apply`.
- `rowsSettleAt(interval, expected)`: picks `Week` or `Month` in `stats-interval`, applies, and asserts the revenue table settles on `expected` rows. The assertion retries because the table refetches after Apply.
- `bucketsTouched(from, to, interval)`: computes how many week (Monday start) or month (1st) buckets an inclusive date range touches. It mirrors the backend `bucketStart` rules in `src/modules/stats/domain/calendar.ts`.
- Test 1, "moves the product's row with a sale and leads from it to the order":
  - Creates a 5000.00 product.
  - Checks `sold-nothing` as manager.
  - Has `user` add 2 units, choose `pickup` shipping and check out. `admin` then records a cash payment.
  - Checks the products-table row shows `2`, follows `product-link`, and clicks `view-orders`. The order list is filtered to the product and has one row, and its view link goes to the order URL.
  - Applies a period 400 to 370 days back and expects `card-orders` to show `0` and `products-empty` to exist.
- Test 2, "shows a refund in the numbers, saves the revenue as a CSV and regroups by week and month":
  - Reads the refunds card as the manager.
  - Buys and pays for a product, then, as admin, refunds the full payment amount on the order edit page and presses Mark returned.
  - Asserts the refunds card grew by at least the refunded total.
  - Downloads `revenue-EUR.csv`, checks its header and that its line count matches the table rows.
  - Checks week and month grouping against `bucketsTouched`.
  - Checks the empty far-back period again.

## Relationships
- Imports `checkoutAs` and `downloadedText` from `tests/support/e2e/steps.ts`. `checkoutAs` checks out the named user's cart and returns the order. `downloadedText` reads the downloaded CSV by filename.

## Notes
- Only the journey's own product is compared exactly. Other specs sell and refund too, so shop-wide figures are not compared exactly. The refund card uses an "at least" check, and the product is priced at 5000.00 to stay in the dashboard's top ten.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Cash refunds open as pending, so the test confirms "Mark returned" through the dialog.
- The far-back-period steps appear in both tests, and test 2 notes that empty-state copy applies only to the `products-empty` block.
