---
source: tests/e2e/specs/journeys/fr8-session-expired-while-typing.cy.ts
source_sha256: c68fe7f3e40f174e4430fc8c5cdec644ce0efdf9455e0b1efd682148feea41b1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:07:13.850448+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr8-session-expired-while-typing.cy.ts

## Purpose
A Cypress end-to-end journey ("FR8") checking that a customer who leaves the address form open until the access token expires can still save. In `jwt` mode the client silently refreshes the session and replays the same request, so no input is lost and no login screen appears. In `cookie` mode there is no access token to lapse, so the save succeeds immediately. The test is demo-only and is tagged `// requires-module: account, addresses`.

## Key elements
- `PAST_ACCESS_TOKEN_MS` (610,000): how far to move the demo backend's clock. This is past the 600 s access-token life but well inside the refresh token's 7 days.
- `STREET` (`'Via Lenta 12'`): the street typed before expiry, and looked for in the list afterwards.
- `describe('FR8 · …')` with a `beforeEach` that runs `cy.visit('/en')` and then `cy.restore()`.
- The single `it` runs in this order:
  1. `cy.skipUnlessDemo()`, then `cy.loginAs('user')`, then open `/en/profile`.
  2. Click `address-add` and fill the five inputs in `address-dialog`. It waits for each to be enabled, clears it, then types the value. Then it picks "Italy" from the country selector.
  3. `cy.travel(PAST_ACCESS_TOKEN_MS)` lapses the token.
  4. Stub-free intercepts alias `POST **/account/addresses` as `save` and `POST **/account/refresh` as `refresh`. Clicks `address-save`.
  5. Reads `sessionMode` with `cy.env`. In `cookie` mode it expects `save` → 201 and zero `refresh` calls. Otherwise it expects `save` 401, then `refresh` 200, then `save` 201.
  6. Final assertions: the dialog is gone, an `address-item` containing `STREET` exists, "Your session has expired" is absent, and the URL still includes `/profile`.

## Relationships
No graph neighbors. The file relies on custom Cypress commands and on the `sessionMode` env value, but none of these are defined in this file, so their implementations are not described here.

## Notes
- It only runs against the demo backend, because the clock move works only there. `cy.skipUnlessDemo()` skips it elsewhere.
- The 401 → refresh → 201 sequence is asserted in order, so a request that quietly succeeds without a refresh in `jwt` mode would fail the test.
- Selectors use `data-test` attributes. The country item is picked from the Vuetify `.v-overlay-container`.
