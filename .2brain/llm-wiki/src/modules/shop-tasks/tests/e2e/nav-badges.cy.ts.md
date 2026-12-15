---
source: src/modules/shop-tasks/tests/e2e/nav-badges.cy.ts
source_sha256: 17045b8daf4fdfe6375ec8fd5fd59b59f4a7ba885351a963c8ad73b98fbc37de
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:42:07.735194+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/tests/e2e/nav-badges.cy.ts

## Purpose
Cypress end-to-end spec for the staff navigation badges in the shop-tasks module. The badges count open work, not unread notices. The spec checks that the Sales > Orders badge matches `GET /shop-tasks/summary` and doesn't change when the notification bell is opened. It also checks that each summary row in the staff digest opens a list that holds what the row counted.

## Key elements
- `InboxLike` is a minimal type for the `/notifications` response. Each item has `id`, `code` and `params` (`count`, `work`). Summary rows carry both `count` and `work`.
- `listShown($body)` reads the list on screen in one pass and returns `{ rows, pages }`.
  - Rows are `tbody tr` entries, excluding Vuetify "no data" and "loading" rows and `[data-test=movement-row]`. Return cards (`[data-test=return-item]`) also count as rows.
  - Pages come from the last `.v-pagination__item`, ignoring `[data-test=ledger-pagination]`. With no pager the count is 1.
- Test "the orders badge shows the open orders and survives opening the bell":
  - Logs in as admin and fetches the summary.
  - Asserts `salesOrders` is greater than 0.
  - Opens the admin menu and checks the `/en/sales/orders` link's `.v-badge__badge` contains that number.
  - Opens and closes the bell, then re-checks the badge.
- Test "every summary row opens a list that holds what the row counts":
  - Demo-only. It skips unless the demo profile is active, then runs the `sweep-staff-digest` job.
  - It fetches the admin's `/notifications` and keeps the items that have a numeric `count` and a string `work`.
  - For each summary, it opens the bell, switches to the work tab, and clicks the row's target link. It asserts that the path contains `work` (the part before `?`), closes the panel, and compares `listShown` against the count.

## Relationships
This file has no graph neighbors and no tracked dependencies on other files. It is a standalone spec that talks to the app only through the browser and the `/shop-tasks/summary` and `/notifications` endpoints.

## Notes
- The comparison depends on the row's code.
  - Only `shop-tasks.staff.low-stock` must match exactly: the row count when there is one page, otherwise the page count, `ceil(count / rows)`.
  - Other rows open a wider list (the row counts by age, the list filters by status), so they only need to hold at least the count.
- The bell's panel stays open after a link click, so the test closes it with Esc before reading the list.
- The first test needs the demo profile's seeded paid orders. Without them its `greaterThan(0)` assertion fails.
- The job runner refuses the live profile, which is why the second test is demo-only.
