---
source: tests/e2e/specs/journeys/at5-audit-filters.cy.ts
source_sha256: a50036d2e160444727c0dc68913ccec23fe6c4a2422077de8eaf0a6dafba5c41
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:50:48.419439+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at5-audit-filters.cy.ts

## Purpose
Cypress end-to-end journey "AT5" that checks each filter on the `/en/audit` page. It creates one known audit action (an admin edits a user's phone) and one failed login. It then verifies that each filter narrows the trail correctly and that reset restores it. The file declares `requires-module: account, observability, users`. Assertions read the row cells directly, because the page has no other handle.

## Key elements
- `UserLike`: a minimal `{ id: string }` interface for the `/users/search` response items.
- `search()`: a local helper that clicks `[data-test=search-submit]` and then calls `cy.settleNetwork()`.
- A single `describe`/`it` block. Its `beforeEach` visits `/en` and calls `cy.restore()`.
- Setup in the test:
  - It looks up the customer's id through `POST /users/search` as admin.
  - It sends `PATCH /users/:id` with a new phone number.
  - It calls `auditHas(userId, 'admin.user.updated')` to wait for the audit row.
  - It sends a `/account/login` request with a wrong password, which should produce a `failure` row.
  - It logs in as admin and looks up the admin's id.
- Steps, in order, each using `cy.step`:
  - **action:** every row contains `admin.user.updated`.
  - **actor:** every row contains the admin's id.
  - **outcome:** `Failure` rows all contain "failure", and `Success` rows never do.
  - **credential:** the key `sk_nosuchkey` leaves no rows, and reset brings them back.
  - **since:** `2099-01-01T00:00` leaves no rows.
  - **until:** `2020-01-01T00:00` leaves no rows, with `since` cleared first.
  - **reset:** the rows return.

## Relationships
- Imports `auditHas` from `tests/support/e2e/steps.ts` and uses it to wait for the audit write after the PATCH.

## Notes
- The test also calls custom Cypress commands that are not defined in this file (`cy.restore`, `cy.accountOf`, `cy.apiAs`, `cy.loginAs`, `cy.env`, `cy.trackNetwork`, `cy.settleNetwork`, `cy.step`, `cy.pickOption`).
- The credential filter is only checked for the empty case. The comment says the key's own rows are covered in `in7-a-key-has-limits`.
- Elements are selected by `data-test` attributes (`filter-action`, `filter-actor`, `filter-outcome`, `filter-credential`, `filter-since`, `filter-until`, `search-submit`, `search-reset`, `list-row`).
- The failed login uses `failOnStatusCode: false` and takes `apiUrl` from `cy.env`.
- The `@all` alias stores the initial row count, but nothing later reads it.
