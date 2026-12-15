---
source: tests/e2e/specs/journeys/op16-the-shop-managers-morning.cy.ts
source_sha256: de223d8e145beb79315baa3e8163daf2288bdf12a4ceb8719410cb321ae527ed
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:11:54.400303+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op16-the-shop-managers-morning.cy.ts

## Purpose
Cypress end-to-end journey "OP16 · The shop manager's morning". It checks that a user with the `manager` role can run the shop (orders, returns, prices, sales pages) while the UI shows no control the backend would refuse. The manager is not the administrator: no API keys, Admin page, realtime stream, Users page or audit trail, and no money actions (refund, offline payment). The file declares `// requires-module: account, api-keys, tasks, inventory, orders, products, returns`.

## Key elements
- `NEW_PRICE` (`'31.40'`): the price the manager types when repricing a product.
- Test 1, "the manager runs the orders, the returns and the prices, and is shown nothing it may not do". It covers:
  - **Menu and access:** the admin menu includes locales, inventory, tasks and the webhooks pages, and excludes users, audit, api-keys, admin and playground/realtime. `isTurnedBack` confirms the manager is turned back from `/en/users`, `/en/audit`, `/en/api-keys` and `/en/admin`.
  - **Customer features:** the manager has a cart in the bar and an add-to-cart button on a product page.
  - **Paid order (`order.paid`):** `mark-started` works and moves the order to `processing`. There is no `open-ship` button. The payment panel is readable, and on the edit page refund-only and cancel-and-refund are disabled and the offline-payment form is absent.
  - **Second order (`order.paidExpress`):** cancel-only works and the status becomes `canceled`.
  - **Return (`return.requested`):** approving it sets the status to `approved`.
  - **Inventory:** the board is readable, with no receipt form, adjust form or sweep button.
  - **Tasks:** the admin seeds a task through the API. The manager sees it and the open control, but no take, resolve or delete controls.
  - **Repricing:** the manager reprices `product.rich`, then logs out, and the guest's product page shows the new price.
- Test 2, "the manager reads the numbers, exports the orders and takes a returned parcel back". It covers:
  - **Sales menu:** the sales stats, payments and orders pages are in the menu.
  - **Stats:** the stats page renders with no 401/403 API responses, tracked by a `cy.intercept` on `apiUrl`.
  - **Orders export:** the export returns 200 with `text/csv`, and no re-auth dialog appears.
  - **Payments:** the payments page lists payments and has no order-reference search (offline control).
  - **Returns:** approve then receive on `return.requested` closes the return.

## Relationships
- Imports `adminMenuLinks` and `isTurnedBack` from `tests/support/e2e/steps.ts`. `adminMenuLinks()` yields the admin menu link hrefs for the menu assertions, and `isTurnedBack(path)` asserts the manager is refused a page.

## Notes
- `beforeEach` visits `/en`, calls `cy.restore()` to reset state, then visits `/en` again.
- Both tests assume seeded subjects (`product.rich`, `order.paid`, `order.paidExpress`, `return.requested`).
- The repricing step waits for the price input to be non-empty before clearing and typing, because saving early sends an empty price.
- Each state change is verified both in the UI and by a `GET` through `cy.apiAs('manager', ...)`.
- The comment on the missing Users entry says the manager holds no `read:User`.
- Besides the imported helpers, the file relies on custom Cypress commands (`cy.step`, `cy.restore`, `cy.loginAs`, `cy.logout`, `cy.subjectId`, `cy.apiAs`, `cy.settleNetwork`) that are not defined in it.
