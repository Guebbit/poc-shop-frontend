---
source: src/modules/cart/tests/e2e/analytics.cy.ts
source_sha256: 707047bee50a4b86df2f7e0c15148b3e4cf52acf26d55a9f428cd69fd8ab6e44
context_sha256: 34a4ec13ade2fb71cfeac4ba79d19a96fa0694233ef4cc55007c291cc8607bca
generated_at: 2026-12-14T10:57:07.390493+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/analytics.cy.ts

## Purpose
A live-only Cypress end-to-end spec that checks one add-to-cart action writes exactly one `cart_item_added` row into Umami. It guards against a past bug where both the frontend (cart store) and backend (`POST /cart/items`) emitted the same event with identical name, properties, website id and visitor hash. Each repo's own tests passed, but counts read double. Only a live run with both trackers pointed at a real Umami can count rows.

## Key elements
- **`describe('Analytics, end to end')`**: the single suite. Its `beforeEach` calls `cy.skipUnlessLive()`.
- **Test: "records one add-to-cart once, not twice"**:
  - Records `since` as one minute ago, then calls `cy.restore()` and sets the `analyticsConsent=granted` cookie.
  - Snapshots the baseline `cart_item_added` count and pageview count.
  - Logs in as `user` (`cy.loginAs`), visits an in-stock product (`cy.subjectId('product.inStock')`) at `/en/products/:id`, clicks `[data-test=add-to-cart]` and waits for the "Product added to cart" text.
  - **Control:** waits for pageviews to rise above the baseline. This proves the browser tracker reaches Umami, so any single row must come from the backend.
  - **Assertion:** waits for `cart_item_added` and asserts the delta equals exactly 1. The message explains that 2 means both repos emit and 0 means the backend isn't reporting.
- **Test: "writes no server-owned event for a visit that changes nothing"**:
  - Visits `/en` with consent granted and confirms a pageview was recorded.
  - Asserts the delta is 0 for `checkout_completed`, `order_created` and `payment_succeeded`.
  - Uses deltas rather than window counts so other tests' events don't cause failures.

## Relationships
Imports its Umami helpers from `tests/support/e2e/umami.ts`:
- `umamiSession`: provides the session passed to every query.
- `eventCounts`: event name to count, since a timestamp.
- `pageviewCount`: current pageview total.
- `waitForPageviews` and `waitForEvent`: wait until a count reaches a target.

## Notes
- It skips under the demo profile (`npm run test:e2e`). That profile runs a real backend but wires no Umami, so there is nothing to count. Using `cy.skipUnlessLive()` keeps this reason in one place, shared with `cy.restore()`.
- Pageviews are the liveness signal because this journey writes no custom events. `products_searched` is never fired on it.
- Consent must be granted via cookie, because Umami's tag loads only after consent.
- The add-to-cart goes through the UI, not the API, so a single user action sets off both trackers.
- `cy.skipUnlessLive`, `cy.restore`, `cy.loginAs` and `cy.subjectId` are repo-wide Cypress commands used here but not defined in this file.
