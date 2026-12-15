---
source: tests/e2e/specs/journeys/fr6-too-many-attempts.cy.ts
source_sha256: 343a80b1c0763fa377f0fe49b6beaf7f3257a9e93005162a1cb7ef44277f9abf
context_sha256: 2847e9b256a74efdad00769d1700151d32a0c8344a2854ebad556f1ab993f633
generated_at: 2026-12-14T14:06:48.731925+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr6-too-many-attempts.cy.ts

## Purpose
A Cypress end-to-end journey for requirement FR6. When the backend's rate-limit budget runs out and answers a login with a 429, the login form must show that message instead of repeating "wrong password". It must also stay on `/en/login` with the email still typed, and let the next honest attempt through once the budget is back. The file is tagged `// requires-module: account`.

## Key elements
- `RATE_LIMITED`: a 429 stub response built with `rejectEnvelope(429, 'RATE_LIMITED', 'Too many requests. Try again shortly.')`. It mirrors what the backend's rate-limit middleware (`refuse`) returns.
- `attemptLogin(email, password)`: clears and fills `[type=email]` and `[type=password]`, then submits `form`. It does not expect the page to change.
- `describe('FR6 · Too many attempts')`: its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en/login`.
- The single test runs these steps:
  1. Get the `user` account with `cy.accountOf('user')`.
  2. Submit a wrong password and capture the text of `[data-test=login-error]`.
  3. Intercept `POST **/account/login` with `RATE_LIMITED` plus a `retry-after: 60` header, and submit again.
  4. Assert the error contains the 429 message and does not contain the earlier wrong-password text.
  5. Assert the path is still `/en/login`, the email field keeps its value, and `#login-page` exists.
  6. Replace the intercept with a pass-through (`request.continue()`) and log in with the correct password.
  7. Assert the URL no longer includes `/login` and `[data-test=nav-login-link]` is gone.

## Relationships
- `tests/support/e2e/envelope.ts`: supplies `rejectEnvelope`, which builds the stubbed 429 response. The file spreads the result and adds `retry-after` to its `headers`.
- `tests/support/problem-stub.ts`: a graph neighbor, but the file does not import it directly. Any link is indirect.

## Notes
- The 429 is stubbed on purpose. The real budget is covered by the backend's own tests, and spending it for real would leak into later specs on a live backend. Only the response shape is meant to be real: the problem details, the `RATE_LIMITED` item in `errors`, and the `Retry-After` header.
- The first, wrong-password attempt hits the real backend. Only the second attempt is stubbed.
- The final attempt uses `request.continue()` to send the request to the real backend again.
- The file relies on the custom Cypress commands `cy.restore`, `cy.accountOf` and `cy.step`, which are not defined in this file.
