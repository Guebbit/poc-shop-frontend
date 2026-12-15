---
source: src/modules/payments/tests/e2e/actions.cy.ts
source_sha256: b63a5f20123a6a91a68b1ead3a5a6c447014adceb4748bc14feb2959c610834b
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T12:13:32.088002+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec for the payments module's empty states. It uses the shared `actionTable` runner to check that each payments tab, when its list read returns an empty page, shows the empty-state copy, no rows and no pager. Each response body is checked against a generated Zod schema.

## Key elements
- `emptyPage`: a constant paged response, `{ items: [], meta: { page: 1, pageSize: 10, totalItems: 0, totalPages: 0 } }`. It is reused as the `emptyBody` for the paged lists.
- `actionTable('payments', [...])`: registers four cases. All use the `admin` persona and `kind: 'empty'`.
  - **All tab** (`/en/sales/payments?tab=all`): intercepts `POST **/payments/search` and validates the body with `SearchPaymentsResponse`.
  - **Awaiting tab** (`?tab=awaiting`): intercepts the same `POST **/payments/search` and validates with `SearchPaymentsResponse`.
  - **Refunds tab** (`?tab=refunds`): intercepts `GET **/payments/refunds?*` and validates with `ListRefundsResponse`.
  - **Attention tab** (`?tab=attention`): intercepts `GET **/payments/attention`. It returns `{ items: [] }` with no paging meta, and validates with `ListPaymentAttentionResponse`.
- Every case sets `empty: { copy: '.v-empty-state', rows: '[data-test=list-row]' }`. These are the selectors for the empty-state element and for the rows that must not appear.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner takes the case definitions (persona, route, intercept, `emptyBody`/`emptySchema`, `empty` selectors) and does the stubbing and assertions. This file contains only data.

## Notes
- The All and Awaiting tabs share the same endpoint, `POST /payments/search`. The tab is selected by the `tab` query param in the route.
- The Attention tab's empty body differs from the other three because it is an unpaged `{ items: [] }`.
- Each `intercept` has an `operation` field that repeats its path (for example `/payments/search`).
- The `emptySchema` values (`SearchPaymentsResponse`, `ListRefundsResponse`, `ListPaymentAttentionResponse`) are imported from `contracts/rest.generated/schemas.zod`.
