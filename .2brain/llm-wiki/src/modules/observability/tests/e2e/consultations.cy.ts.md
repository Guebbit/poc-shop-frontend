---
source: src/modules/observability/tests/e2e/consultations.cy.ts
source_sha256: 8dbf235574cb8cc1e9c969a659f3af5e7968fd2a0b6a6ab1b12e030920092af7
context_sha256: 4d12ccdc707161f014ff4cdb5f91eada693a7569d14671d98ba1b0937a34a338
generated_at: 2026-12-14T11:47:33.799839+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/e2e/consultations.cy.ts

## Purpose
Cypress end-to-end spec for the "Who opened my data" section of the profile page, run against the real API. It checks that when a staff member opens a customer's record, the customer's profile lists that visit with a purpose but without naming the staff member. It also checks that someone nobody opened sees an empty list.

## Key elements
- `reloadUntilRow(attempts)`: a recursive helper. It intercepts `GET **/account/consultations*`, reloads the page, and waits for the response. If `items` is empty and attempts remain, it reloads again. It exists because the audit write happens after the request that caused it, so the first read can come back empty.
- `describe('Who opened my data')`: its `beforeEach` visits `/en` and calls `cy.restore()`.
- Test 1, "lists a staff visit with its purpose, never the staff member":
  - It fetches the customer's `/account` as `user`, then calls `GET /users/<id>` as `admin`.
  - It logs in as `user` and visits `/en/profile`, then calls `reloadUntilRow(10)`.
  - It asserts at least one `[data-test=consultation-row]`.
  - It asserts that `[data-test=profile-consultations]` does not contain the admin's email.
- Test 2, "lists nothing on the profile of someone nobody opened": it logs in as `editor`, visits `/en/profile`, and expects `[data-test=consultations-empty]` to exist and no `consultation-row` elements.

## Relationships
- Imports `seedAccount` from `tests/support/e2e/scenario.ts` and uses `seedAccount('admin').email` as the string that must not appear on the customer's profile.

## Notes
- The retry gives up after 10 extra reloads. The callback does not fail on an empty result. The following `consultation-row` assertion is what fails.
- The `user`, `admin` and `editor` roles are seeded accounts.
- The spec relies on the custom Cypress commands `cy.restore`, `cy.apiAs` and `cy.loginAs`, which are not defined in this file.
