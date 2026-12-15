---
source: tests/support/e2e/envelope.ts
source_sha256: c940c68acb47800d5153dacc34873fb84f4464bfbfde9cd07582bcfca206f2aa
context_sha256: b121d71c726db158e94a2ed03bcb6aaee24f16e2704599fb5c0859fbc258ef2c
generated_at: 2026-12-14T14:26:19.064253+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/envelope.ts

## Purpose
Cypress e2e support module for tests that stub error responses ("problem" envelopes). It provides a guard that checks a stubbed HTTP status is actually declared in the OpenAPI contract, and re-exports the error-code and problem-stub helpers so specs can import everything from one place.

## Key elements
- `expectDeclaredStatus(method, pathTemplate, status)`: runs the Cypress task `declaredStatuses` (with `log: false`) for the given verb and `openapi.yaml`-style path template (e.g. `/orders/{id}/cancel`). It asserts that the returned status list includes `status`, with a message naming the operation. It then yields the declared list as `Cypress.Chainable<number[]>`. The check exists so a stub never exercises a branch the server cannot produce.
- `ERROR_CODES`, `ErrorCode` (re-export): from `contracts/rest.generated/error-codes`.
- `PROBLEM_MEDIA_TYPE`, `rejectEnvelope`, `RejectResponse` (re-export): from `../problem-stub`.

## Relationships
- Re-exports from `tests/support/problem-stub.ts`, so specs get the stub builder and its media type through this module.
- The e2e specs in the neighbor list (`src/modules/account/tests/e2e/auth.cy.ts`, `fr6-too-many-attempts.cy.ts`, `vi3-a-guest-writes-to-the-shop.cy.ts`) are in the dependency graph as consumers of this module. Their exact usage is not visible here.
- `tests/support/e2e/action-table.ts` is a graph neighbor in the same folder. The file content shows no direct interaction.

## Notes
- `expectDeclaredStatus` depends on a `declaredStatuses` task being registered in the Cypress config. That task is not defined in this file.
- The path template must match the spelling in `openapi.yaml`, not a concrete URL.
