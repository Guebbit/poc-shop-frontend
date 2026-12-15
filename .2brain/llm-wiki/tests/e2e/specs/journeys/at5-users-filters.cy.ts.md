---
source: tests/e2e/specs/journeys/at5-users-filters.cy.ts
source_sha256: 0949eaed5091d32d00290931ccb03362669af2a6aff1469df5098a8277e9b0bd
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:52:05.318352+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-users-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5 · Users list filters". It checks that the admin Users list narrows correctly under the email, id, active, text and deleted filters, and that "reset" restores the full list. The seeded customer (the `user` account) is the witness for matches. The file header also names the banned `marcus` as a witness that appears only under "Inactive", but the test body never checks `marcus` directly. The file is tagged `// requires-module: account, users`.

## Key elements
- `UserLike` — local interface (`{ id: string }`) describing the part of a user the test reads from the API response.
- `describe('AT5 · Users list filters')` — contains one `it` that runs the whole story.
- `beforeEach` — visits `/en`, calls `cy.restore()`, logs in as `admin`, starts `cy.trackNetwork()`, opens `/en/users`, then calls `cy.settleNetwork()`.
- The single test looks up the customer's id with `cy.apiAs('admin', 'POST', '/users/search', { email })`, using the email from `cy.accountOf('user')`. It then captures the unfiltered list as `all` and runs these steps, each followed by `resetSearch()` (which restores the list):
  - **email** — the list is exactly `[customerId]`.
  - **id** — the list is exactly `[customerId]`.
  - **inactive** — the customer is absent and rows exist. The test then combines the id filter with Active, which gives `[customerId]`. The same id filter with Inactive gives `[]`.
  - **text** — typing the email's local part keeps the customer in the list, and the list is shorter than `all`.
  - **deleted** — "Deleted only" shows no `row-deleted` rows and no customer, because nothing in the seed is soft-deleted.

## Relationships
- Imports `listedIds`, `submitSearch` and `resetSearch` from `tests/support/e2e/steps.ts`. These are shared helpers: `listedIds` reads the ids of the listed rows, `submitSearch` submits the filters, and `resetSearch` resets them. The test relies on all three for every assertion.
- Also relies on custom Cypress commands (`restore`, `loginAs`, `trackNetwork`, `settleNetwork`, `accountOf`, `apiAs`, `step`, `pickOption`). They are not imported here and are presumably registered by the e2e support setup.

## Notes
- Elements are selected through `data-test` attributes: `filter-email`, `filter-id`, `filter-active`, `filter-text`, `filter-deleted`, `list-row` and `row-deleted`.
- A code comment says the page shows ten rows. For that reason the Active/Inactive check for the customer filters by id instead of relying on the customer appearing on page one.
- In the inactive step, the id filter is typed and the Active/Inactive picks are made without a reset in between. Only the final `resetSearch()` clears them.
- In the "deleted" step the `resetSearch()` at the end is not called, so filter state is left as is. The `beforeEach` restore handles the next test.
