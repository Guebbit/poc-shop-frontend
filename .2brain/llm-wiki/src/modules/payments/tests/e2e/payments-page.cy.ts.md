---
source: src/modules/payments/tests/e2e/payments-page.cy.ts
source_sha256: 192f93bfb956f91bd03488bddf804360872e7f4700bb6a0150b6aa4d8ab1d15d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:14:04.151971+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/e2e/payments-page.cy.ts

## Purpose
Cypress end-to-end spec for the staff Payments page, run against the real backend. It checks that the page renders the four tabs, opens a payment drawer from a row, filters and resets the list, keeps the active tab in the URL, and keeps customers out. The numbers are the backend's responsibility and are tested there. This spec only checks that the page shows them.

## Key elements
- **`describe('Payments page')`** is the top-level suite. Its `beforeEach` visits `/en` and calls `cy.restore()` to reset state before each test.
- **`as an administrator`** logs in with `cy.loginAs('admin')`, visits `/en/sales/payments`, and waits for `#payments-list-page`. It has these tests:
  - **Tabs:** `payments-tab-all`, `-awaiting`, `-refunds` and `-attention` exist, and `payments-all` is visible by default.
  - **List and drawer:** at least one `payment-row` appears (10s timeout) and has a `payment-status`. Clicking a row shows `payment-drawer`, which contains `drawer-open-order`. `drawer-close` hides it again.
  - **Filtering:** `cy.pickOption` sets `filter-display-status` to "Succeeded" and `payments-search-submit` applies it. Every row must then contain "Succeeded". `payments-search-reset` restores a non-empty list.
  - **Tab in URL:** clicking the refunds tab puts `tab=refunds` in the URL. After `cy.reload()`, `payments-refunds` is still visible.
  - **Attention tab:** `payments-attention` is visible and `attention-audit-note` contains `payment.amount_mismatch`.
  - **Awaiting tab:** `payments-awaiting` is visible with at least one `awaiting-row`. Clicking the first row opens `payment-drawer`.
- **`as a customer`** logs in as `user` and visits `/en/sales/payments`. The test expects `#home-page` and pathname `/en`, so the customer is redirected home.

## Relationships
This file has no dependency-graph neighbors and imports nothing. It is a standalone spec that exercises the running app through the browser.

## Notes
- Tests need seeded data. The list and awaiting tests assert at least one row, so an empty database fails them.
- The attention-tab test title says "or says nothing does", but the test only asserts that the audit note contains `payment.amount_mismatch`.
- Selectors use `data-test` attributes, except for the page IDs `#payments-list-page` and `#home-page`.
- All routes are under the `/en` locale.
- `cy.restore`, `cy.loginAs` and `cy.pickOption` are Cypress commands that this file calls but does not define or import.
