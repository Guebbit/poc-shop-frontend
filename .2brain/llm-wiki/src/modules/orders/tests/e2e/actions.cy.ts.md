---
source: src/modules/orders/tests/e2e/actions.cy.ts
source_sha256: 9751d2d788f6d52aaaecb17f0f19f15c91ce117d2b65f13f349c71d96006909b
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T11:56:45.617662+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec holding the orders module's failure-path rows for the shared `actionTable` runner. Each row stubs a request with a server fault (or an empty/slow answer) and checks that the UI shows the alert, keeps what the user typed or the existing content, and recovers once the stub is removed.

## Key elements
- `emptyPage`: a zero-item search-page body (`page: 1, pageSize: 10, totalItems: 0, totalPages: 0`), used as the stubbed answer in the empty rows.
- `actionTable('orders', [...])`: the single call, registering nine rows. Each row has `name`, `persona` (`admin` or `user`), `route` (a string, or a function resolving a subject id via `cy.subjectId(...)`), an `intercept` (`method`, `url` glob, `operation`), and a `kind`. The rows by kind:
  - **`form`**: staff order edit (`PATCH /orders/{id}`). `prepare` types an email, `trigger` submits, and the alert is `order-edit-form-error`.
  - **`empty`** (two rows): `POST /orders/search` answered with `emptyBody`/`emptySchema` (`SearchOrdersResponse`).
    - Customer `/en/orders`: the empty state has a CTA link to `/en/cart`.
    - Staff `/en/sales/orders`: the empty state has no CTA.
  - **`slow`**: the edit page's `GET /orders/{id}` read. The form stays closed until it lands, and a refetch keeps the typed value in `order-edit-email`.
  - **`dialog`** (two rows): fulfillment hold (`hold-error`) and shipment (`ship-items-error`), both `POST` under `/delivery/fulfillment-orders/{id}/...`. The dialog must stay open with the typed input.
  - **`row`** (three rows): customer cancel (`order-cancel-error`), staff list export (`orders-export-error`, `GET /orders/export`), and customer buy-again (`POST /cart/reorder`, `order-reorder-error`). The `listed` selector must stay present.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`, the runner that interprets these row definitions. It defines how each `kind` is exercised; this file only supplies data and the per-row `prepare`/`trigger` callbacks.

## Notes
- Subject ids come from the seeded fixtures `order.otherPending`, `order.paidExpress` and `order.paid`, through the custom `cy.subjectId` command.
- The export row expects the generic message "Something went wrong on our side. Please try again." instead of the server's message. A comment in the file says a CSV answer is read as text, so the envelope's message is not shown.
- The shipment row sets both `dialog` and `control` to `[data-test=ship-submit]`. Its `prepare` first clicks `mark-started`.
- The hold row uses the custom `cy.pickOption` command to choose the reason.
- The empty rows take their `emptySchema` (`SearchOrdersResponse`) from the generated contracts' `schemas.zod`, imported at the top of the file.
