---
source: tests/e2e/specs/journeys/at5-payments-filters.cy.ts
source_sha256: acc665c648dd2405811ade1b977522aefc25940c500378005fb762bf4ab0d7bc
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:51:20.868339+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-payments-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5 · Payments and refunds filters". It checks that each filter on the admin payments page narrows the list to rows that actually match, and that a filter window holding nothing empties the list. It is tagged `requires-module: account, orders, payments`. The tests run against seeded subjects, which must appear in the filtered list.

## Key elements
- `PaymentLike` is an interface for the part of a payment the filters are checked against: `provider`, `method`, `reference`, `amount`, `createdAt` and `receivedAt`.
- `listedOrders(link)` reads the `data-test` order links in the list rows. It returns a chain that yields the order ids, taken from each `href` after `/orders/`, in list order. The rows show the order number rather than the id, so the id has to come from the link.
- `narrowedTo(apply, included, excluded)` applies a filter and clicks `payments-search-submit`. It asserts that the listed orders include and exclude the given ids, then clicks `payments-search-reset`.
- `beforeEach` visits `/en`, calls `cy.restore()`, logs in as `admin` and opens `/en/sales/payments`. It waits for `payments-all` to be visible.
- Payments test covers these filters:
  - **Method:** cash lists the cash payment and not the card one.
  - **Provider:** every row contains the card provider, and an unknown provider gives no `payment-row`.
  - **Order id:** exactly the chosen order.
  - **Reference:** only the payment that carries it.
  - **Amount:** a min/max range set to the card amount.
  - **Created window:** around the card payment, then a `to` date of 2000-01-01 that empties the list.
  - **Received window:** around the cash payment. It falls back to `createdAt` if `receivedAt` is missing.
- Refunds test opens the refunds tab and covers these filters:
  - **Status:** `Succeeded` lists the refunded order.
  - **Reason:** `Cancellation` lists it, and `Goodwill` gives no `refund-row`.
  - **Order id:** the list deep-equals `[refundedId]`.
  - **Created window:** `to` set to 2000-01-01 empties the list.

## Relationships
- Imports `dayShifted` and `paymentOfOrder` from `tests/support/e2e/steps.ts`.
  - `dayShifted(date, ±1)` builds the created and received window bounds.
  - `paymentOfOrder<PaymentLike>('admin', orderId)` fetches the seeded payment for an order.

## Notes
- The test throws `AT5: a seeded order has no payment` if either seeded order has no payment.
- The reference check is skipped when neither payment has a reference.
- The amount test excludes the cash order only when its amount differs from the card amount.
- Each filter step ends with a reset click, so the next step starts from an unfiltered list. The final received-window step and the final refunds step don't reset.
