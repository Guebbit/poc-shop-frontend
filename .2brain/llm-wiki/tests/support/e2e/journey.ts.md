---
source: tests/support/e2e/journey.ts
source_sha256: a28eca0432955db082d3f5f36f842485381726d3f6f127d49effa57f699e966e
context_sha256: 5c58b000af856c5bb056df8b25cf3d290cf0ac3dbef191e20e97d0c9ef9621b8
generated_at: 2026-12-14T14:27:35.031774+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/journey.ts

## Purpose
Cypress custom commands for long "journey" specs: naming phases of a story so failures say where they happened, and moving the demo backend's clock (plus optionally the browser's). It also holds two small browser helpers (clipboard grant, `window.open` stub).

## Key elements
- `cy.step(name)`: logs a bold `STEP` line and records the name as the current step. The assignment is queued via `cy.then` (`enterStep`) so it happens when the command runs, not when the queue is built.
- `Cypress.on('fail')` handler: prefixes the error message with the current step via `prefixWithStep`, then rethrows (otherwise the failure would be swallowed). The stack is left unchanged.
- `cy.travel(ms)`: `POST {apiUrl}/__test/clock` with `{ advanceMs: ms }`, then runs the `forgetAdminTokens` task so staff sessions kept for the admin-token cache are re-created on next use. It throws when `liveProfile` is `true`.
- `cy.runJob(name)`: `POST {apiUrl}/__test/jobs/:name` and yields `{ job, result }`. On a 404 it fetches `GET /__test/jobs` (`listedJobs`) and throws an error listing the available jobs. Any other non-200 fails the assertion. It throws when `liveProfile` is `true`.
- `cy.travelEverywhere(ms)`: calls `cy.travel` first, then moves a Date-only browser clock. The first call installs it with `cy.clock(Date.now() + ms, ['Date'])`, and later calls `tick(ms)` it.
- `cy.grantClipboard()`: grants `clipboardReadWrite` and `clipboardSanitizedWrite` for the `baseUrl` origin via CDP (`Browser.grantPermissions` through `Cypress.automation`). It needs a Chromium-family browser and must run after `cy.visit()`.
- `cy.stubWindowOpen()`: stubs `win.open` on the current window with the alias `@windowOpen`.
- A `declare global` block adds all of these to `Cypress.Chainable`, with the doc comments.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, which wraps each command implementation so that its return type fits the command's declared type.
- `scripts/e2e/step-prefix.ts`: supplies `prefixWithStep`, which builds the `[step: <name>]` failure prefix.
- `tests/support/e2e/e2e.ts`: a neighbor in the graph. The file itself does not show how the two connect (likely this support file is loaded from there).
- `docs/reference/tests-e2e.md`: the reference documentation for these e2e tests.

## Notes
- The demo-only commands (`travel`, `runJob`, `travelEverywhere`) should be preceded by a demo-only guard in the test, as their docs state.
- The server clock only moves forward. A jump past a day ends a `loginAs` session, and staff or admin sessions end after 30 minutes idle. TTL indexes never move. The clock alone does not run jobs, so trigger the reacting job separately (for example with `cy.runJob`).
- `travelEverywhere` moves only `Date` in the browser, not timers. To make the page start on the fake clock, install it before `cy.visit`.
- Two `beforeEach` hooks reset `currentStep` and `browserClock`, so state does not leak between tests.
- `cy.log` output does not reach CI terminal output. This is why the step name is placed in the failure message.
