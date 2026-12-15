---
source: tests/support/problem-stub.ts
source_sha256: 70839081785696723c3aeef71f3c38f9bde9b3a17211205b77c2a6746a9f4c4a
context_sha256: 8b86807cf4eed2124c003796b299aa6a1f56279136feb8712447211cc375d8c3
generated_at: 2026-12-14T14:31:09.183083+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/problem-stub.ts

## Purpose
Builds stubbed backend refusal responses for Cypress `cy.intercept` that match the real RFC 9457 problem-details shape. Hand-typed stub bodies can drift from what the backend sends, so a page could pass against a shape that never occurs. Building them here, typed on the contract's `ErrorCode` list, keeps stubs honest.

## Key elements
- `rejectEnvelope(status, code, message = code)`: returns a `RejectResponse` with `statusCode`, a `content-type: application/problem+json` header, and a body. The body has `type: 'about:blank'`, `title` (the English phrase for the status), `status`, `detail` (the message), and `errors: [{ code, message }]`.
- `PROBLEM_MEDIA_TYPE`: the constant `'application/problem+json'`.
- `ProblemBody`: a hand-written copy of the contract's `Problem` type (`type`, `title`, `status`, `detail`, `errors`).
- `RejectResponse`: the part of a `cy.intercept` static response that a reject uses (`statusCode`, `headers`, `body`).
- `REASON_PHRASES` (private): maps 400, 401, 403, 404, 409, 412, 413, 422, 429, 500 and 503 to their RFC 9110 phrases.

## Relationships
- Imports the `ErrorCode` type from the generated error-codes contract, so a mistyped code fails to compile.
- `tests/unit/scripts/e2e/problem-stub.spec.ts` is its unit spec. Per the `ProblemBody` doc comment, the envelope unit spec assigns a stub's body to the generated `Problem`, so a member the contract adds fails there.
- `tests/support/e2e/envelope.ts` and `tests/support/e2e/action-table.ts` sit beside it in the support layer. The file content does not show how they use it.
- The e2e specs `src/modules/account/tests/e2e/auth.cy.ts`, `tests/e2e/specs/journeys/fr6-too-many-attempts.cy.ts` and `tests/e2e/specs/journeys/vi3-a-guest-writes-to-the-shop.cy.ts` are related to it in the dependency graph. The file content does not show how they use it.

## Notes
- `ProblemBody` is written out by hand on purpose. Importing the generated `Problem` would pull the whole app through the generated contract's index module into the Cypress project.
- The header comment names `declaredStatuses`, a Node task in the Cypress config, as the other half of the safeguard. That task refuses a status the contract does not list for the operation.
- A status missing from `REASON_PHRASES` gets `title` set to the numeric status as a string.
- When `message` is omitted, it defaults to the code's own name. The same value is used for both `detail` and `errors[0].message`.
