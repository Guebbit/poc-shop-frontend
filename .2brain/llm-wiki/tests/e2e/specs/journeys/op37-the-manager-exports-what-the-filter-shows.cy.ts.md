---
source: tests/e2e/specs/journeys/op37-the-manager-exports-what-the-filter-shows.cy.ts
source_sha256: 8654fe9d5ac6a9acc4f9945184ea02a7fb336b34e0945a480af97bd170ea7746
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:16:28.770799+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op37-the-manager-exports-what-the-filter-shows.cy.ts

## Purpose
Cypress end-to-end journey (OP37) verifying that when a manager filters the orders list to "Paid" and clicks Export, the CSV the browser saves is byte-for-byte the server's response. The file must also hold one line per listed order plus a header, and contain every order number shown on screen. No CSV parsing is used, only equality, line counts and substring checks.

## Key elements
- `// requires-module: account, orders`: header comment declaring the modules this spec depends on.
- `describe('OP37 · ...')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, logs in as `manager` via `cy.loginAs`, then opens `/en/sales/orders`.
- A single test, `saves the server’s CSV, one line per listed order`, which runs in steps:
  1. Filters status to "Paid" with `cy.pickOption` and `submitSearch()`, then asserts that rows are listed. It captures the listed IDs with `listedIds()`.
  2. Intercepts `GET **/orders/export*` as `@exportOrders` and clicks `[data-test=orders-export]`. It asserts a 200 status and strips a leading BOM (`\uFEFF`) from the served body. It then reads the file name from `content-disposition` with `servedFileName` and checks it matches `orders-YYYY-MM-DD.csv`. `downloadedText(name)` reads the saved file, and the test asserts it equals the served body once the BOM is stripped from both.
  3. Calls `cy.apiAs('manager', 'GET', '/orders?status=paid&pageSize=100')` and asserts that `items.length` equals the saved file's line count minus 1 (the header).
  4. Iterates over `[data-test=row-order-number]` and asserts that each number appears in the saved file.

## Relationships
Imports four helpers from `tests/support/e2e/steps.ts`: `submitSearch` (runs the filter), `listedIds` (reads the IDs of the listed rows), `servedFileName` (extracts the file name from the `content-disposition` header) and `downloadedText` (reads the downloaded file's text). The `cy.*` custom commands (`restore`, `loginAs`, `step`, `pickOption`, `apiAs`) are used but not defined in this file or in that neighbor's imports.

## Notes
- The server prepends a byte-order mark so spreadsheets read UTF-8. The saved file keeps it, and the test strips it from both sides before comparing.
- The line count uses `saved.trim().split('\n')`. The API query uses `pageSize=100`, so the count check assumes the paid orders fit in one page.
- The final `expect(ids.length).to.be.greaterThan(0)` is the only place the captured `ids` are used.
