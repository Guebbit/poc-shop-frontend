---
source: tests/support/e2e/login-challenge.ts
source_sha256: 9b6efbba4c04e07b56161c2b344aa0d3aa6d03dbbdd21870aefe893b077c531e
context_sha256: 4e90df7e6336dd98b7dcd3ca01eac0ce8768013872e37a99bde162d90a8c293a
generated_at: 2026-12-14T14:28:08.892745+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/login-challenge.ts

## Purpose
Provides a Cypress helper that completes the two-factor (TOTP) challenge page during login in end-to-end tests. It generates the code an authenticator app would show for an account's secret and submits it.

## Key elements
- `answerChallengePage(totpSecret)` – the only export.
  - Asserts that `#two-factor-challenge-page` exists.
  - Reads the `apiUrl` value via `cy.env`.
  - Calls the `loginTotpCode` Cypress task with `{ secret, apiUrl }` to get the code.
  - Types the code into `[data-test=two-factor-challenge-code] input`.
  - Clicks `[data-test=two-factor-challenge-submit]`.

## Relationships
- Neighbors listed in the graph are the specs and support files around this helper. Those specs are `auth.cy.ts` and the journey specs `at11`, `fr20`, `fr23`, `fr9` and `op11`. They are consistent with being its callers, but the file itself only exports the function. `commands.ts` is the sibling support module.
- Depends on a `loginTotpCode` task being registered on the Cypress side. That registration is not in this file.
- Depends on an `apiUrl` Cypress environment value being available.

## Notes
- The `totpSecret` argument is the account's base32 authenticator secret.
- The code is produced by a Cypress task, not computed in the browser. It is passed `apiUrl` as a string, so the task presumably needs to know the API under test. That purpose is not stated in this file.
- The helper asserts the challenge page is present before it types anything. It should be called only after the login flow has reached that page.
