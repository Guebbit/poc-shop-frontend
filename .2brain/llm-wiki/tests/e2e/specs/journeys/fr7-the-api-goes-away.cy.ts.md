---
source: tests/e2e/specs/journeys/fr7-the-api-goes-away.cy.ts
source_sha256: bcb7aca667297e8f402603e505f7afb5a29ec6942c9aab9c7f0cdd46659ad81c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:07:01.581822+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr7-the-api-goes-away.cy.ts

## Purpose
A Cypress end-to-end journey (FR7) that checks the UI's behavior when the API becomes unreachable mid-session. It verifies that the current page stays in place, a readable toast appears, a half-filled contact form keeps all its values with a way to retry, and everything recovers once the API answers again, with nothing retyped. The API failure is stubbed with `forceNetworkError`, so the test targets the UI's reaction rather than the backend. The file is tagged `// requires-module: tasks, products`.

## Key elements
- `UNREADABLE`: regex (`undefined|[object|network error|null`, case-insensitive). Error text must not match it, so raw codes or non-sentences fail the test.
- `fireOnline()`: dispatches a browser `online` event on the page's window. The health probe re-runs on this event, so the test triggers it instead of waiting for the slow retry timer.
- `describe('FR7 · The API goes away mid-session')`: `beforeEach` visits `/en` and calls `cy.restore()`. It holds a single `it` that walks through these steps:
  1. On `/en/products`, product cards are visible and there is no `health-banner`.
  2. After `cy.intercept(apiUrl/**, { forceNetworkError: true })`, a search for "dog" shows a toast (`[role=region] .v-alert`) longer than 20 characters that doesn't match `UNREADABLE`. The list page and cards stay. The banner is still absent.
  3. After `fireOnline()`, the health banner appears.
  4. On `/en/contact`, the user fills email, subject and message, then submits. A readable `contact-submit-error` appears, all three field values are preserved, and the submit button is not disabled.
  5. New intercepts call `request.continue()` for the API wildcard and for the health-check `GET apiUrl/`. After `fireOnline()` the banner disappears. Clicking submit again clears the subject field and removes the error.

## Relationships
This file has no dependency-graph neighbors and is self-contained. It uses Cypress custom commands and configuration that are not defined in it, and it relies on the app's `data-test` selectors.

## Notes
- The health banner doesn't react to failed requests. It only updates on the startup probe, on `online` events, and on a slow retry while the API is down. This is why the test asserts the banner is absent until `fireOnline()` is called.
- Cypress runs the most recently defined intercept first, so the "recovery" intercepts that call `request.continue()` override the earlier `forceNetworkError` stub. The health-check intercept is defined separately for the exact `GET apiUrl/` probe.
- Success after recovery is shown only by the subject field being emptied and the error disappearing. The test doesn't assert any success message.
