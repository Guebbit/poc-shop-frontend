---
source: src/modules/site/tests/e2e/operator.cy.ts
source_sha256: 3f0f66ca11e44d1f1884a8d0dfa5aad9ea81efcd88a8491a20e6f32ba0fd6f5c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:47:50.007927+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/e2e/operator.cy.ts

## Purpose
Cypress end-to-end spec that checks how the site shows its operator (the party running the deployment). It covers the footer line on every page and the identity block on the Legal notice and Privacy pages. The operator comes from the deployment's own `NODE_LEGAL_*` settings. The spec doesn't hard-code expected text. It reads it from `GET /config`, the one place the backend sends it.

## Key elements
- `Operator` (interface): the slice of the `/config` `operator` object the spec uses. Its fields are `legalName`, optional `vatNumber`, `street`, `city` and `email`.
- `operatorFromConfig()`: gets `apiUrl` from `cy.env`, requests `${apiUrl}/config`, and yields `response.body.operator` as a Cypress chain.
- `describe('Site · the operator')`: holds two tests. A `beforeEach` runs `cy.visit('/en')` and then `cy.restore()`.
  - Footer test: visits `/en` and asserts `[data-test=footer-operator]` contains `legalName`. It also asserts the VAT number, but only when the operator has one.
  - Identity test: visits `/en/legal` and `/en/privacy`. On each it asserts `[data-test=operator-identity]` contains `legalName`, `street`, `city` and `email`.

## Relationships
No graph neighbors. The spec talks to the running app only through the browser (`/en`, `/en/legal`, `/en/privacy`, and the `data-test` selectors `footer-operator` and `operator-identity`). It also calls the backend's public `GET /config` endpoint.

## Notes
- The tests compare against what the backend reports and don't use fixed strings. They therefore work with whatever `NODE_LEGAL_*` values the deployment has.
- `vatNumber` is optional, so the VAT assertion is skipped when `/config` doesn't send one.
- Only the English locale (`/en`) is tested.
