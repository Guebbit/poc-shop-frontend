---
source: src/modules/api-keys/tests/e2e/api-keys.cy.ts
source_sha256: a2e357e9dd94c58587cc0ec08fca2b874d448f7ebcc3381a9c999da851969c5b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:45:30.176717+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/e2e/api-keys.cy.ts

## Purpose
Cypress end-to-end spec for the admin-only `api-keys` module. It drives the real app through the list page and the full mint-then-revoke flow. Accessibility checks live in a separate spec, so this file covers only functional behavior.

## Key elements
- `unique()`: returns a `Date.now()`-plus-random string, used to give each run's credential a distinct name so specs racing the same backend don't collide.
- `weekAhead()`: returns a `datetime-local`-formatted value one week in the future, because the mint form requires an expiry.
- `describe('API keys')`: its `beforeEach` visits `/en`, calls `cy.restore()`, then `cy.loginAs('admin')`.
- `describe('List')`: visits `/en/api-keys` and checks that:
  - `#api-keys-list-page` exists and the `h1` contains "API keys".
  - a "New credential" link or button is present.
- `describe('Mint and revoke')`: a single test that runs these steps:
  1. Fill the form at `/en/api-keys/create`: name, a `display:Locale` permission, and the expiry.
  2. Submit and assert that the secret-reveal modal shows a non-empty secret. The `api-key-curl` line must contain that same secret. The secret is stored as the Cypress alias `shownSecret`.
  3. Tick the "saved" confirmation and click continue. The test then checks that the URL is back on the list and not on `/create`, that "Credential minted" is shown, and that `api-key-curl` is gone.
  4. Reload and assert that the secret appears nowhere in the body.
  5. Set the page size to 50 via `cy.pickOption`, then click revoke on the new row.
  6. Confirm in the dialog, whose message must contain "keeps running". The test then asserts that the row no longer has a revoke button.

## Relationships
None. The file has no graph neighbors and imports nothing. It is a standalone spec that runs against the live app through the browser, using `data-test` selectors.

## Notes
- The secret is verified to be shown exactly once. After "Done" and a reload it must not appear anywhere on the page.
- The page size is raised to 50 because the list has no search, so the new credential must fall on the single fetched page.
- The revoke dialog's audit link belongs to the `observability` module, which this module's build may lack, so the test deliberately doesn't assert it.
- Routes are hard-coded to the `/en` locale.
