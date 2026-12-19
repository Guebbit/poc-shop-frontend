---
source: src/modules/payments/tests/e2e/actions.cy.ts
source_sha256: a4c9f736c50a4d2e4b11d14613ab4a4e09d8e7f894da36db477b9385a85cd5cb
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-19T11:36:48.197828+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec for the payments module's empty states. It feeds a declarative table of cases to the shared `actionTable` runner. Each case answers a list read with a schema-checked empty page and expects the screen to show its empty copy, no rows and no pager.

## Key elements
- `emptyPage`: the shared empty response body, `{ items: [], meta: { page: 1, pageSize: 10, totalItems: 0, totalPages: 0 } }`.
- `actionTable('payments', [...])`: registers four cases. Each one uses the `admin` persona and `kind: 'empty'`.
  - **All tab** (`?tab=all`): intercepts `POST **/payments/search` and validates the body with `SearchPaymentsResponse`.
  - **Awaiting tab** (`?tab=awaiting`): uses the same `POST **/payments/search` intercept and `SearchPaymentsResponse` schema.
  - **Refunds tab** (`?tab=refunds`): intercepts `GET **/payments/refunds?*` and validates with `ListRefundsResponse`.
  - **Attention tab** (`?tab=attention`): intercepts `GET **/payments/attention?*` and validates with `ListPaymentAttentionResponse`.
- Every case sets `empty: { copy: '.v-empty-state', rows: '[data-test=list-row]' }`, which gives the selector for the empty-state copy and the selector for rows that must be absent.
- Each case's route is `/en/sales/payments?tab=<tab>`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner consumes the case definitions: persona, route, intercept, kind, `emptyBody`, `emptySchema` and `empty`.

## Notes
- The All and Awaiting cases hit the same endpoint and schema. Only the `tab` query parameter differs.
- All four cases share one `emptyPage` object.
- The `operation` field on each intercept repeats the endpoint path without its glob and query pattern, for example `/payments/refunds`.
- The response schemas (`SearchPaymentsResponse`, `ListRefundsResponse`, `ListPaymentAttentionResponse`) come from the generated REST contracts (`schemas.zod`) and check the stubbed empty bodies.
