---
source: tests/support/e2e/journey.ts
source_sha256: a28eca0432955db082d3f5f36f842485381726d3f6f127d49effa57f699e966e
context_sha256: f5059e0805f945020ac8a9b6d3c9b5e022a173269d0cee115a002da7ca5a1506
generated_at: 2026-12-19T12:10:20.257286+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/journey.ts

## Purpose
Registers the Cypress custom commands that long "journey" specs are built from: naming the phases of a test, and manipulating the demo backend's (and optionally the browser's) clock and background jobs. It also stamps the current step name onto failure messages, since that is the one place CI output reliably carries it (`cy.log` never reaches the terminal).

## Key elements
- **`step(name)`**: Logs a bold `STEP` line and, when the command runs, records `name` as the current step. It is set through `cy.then` because Cypress builds the whole queue first.
- **`Cypress.on('fail')` handler**: Prefixes the error message with the current step via `prefixWithStep`, then rethrows. The stack keeps the original.
- **`travel(ms)`**: Sends `POST {apiUrl}/__test/clock` with `{ advanceMs }`, then runs the `forgetAdminTokens` task so staff sessions kept for `cy.apiAs` sign in again. Demo only.
- **`runJob(name)`**: Sends `POST /__test/jobs/:name` and yields `{ job, result }`. On a 404 it fails with the list of jobs from `GET /__test/jobs`. Any other non-200 status fails the test. Demo only.
- **`travelEverywhere(ms)`**: Calls `cy.travel(ms)`, then moves the browser clock too. The first call installs a Date-only `cy.clock`. Later calls `tick` the stored clock.
- **`grantClipboard()`**: Grants `clipboardReadWrite` and `clipboardSanitizedWrite` for the `baseUrl` origin. It uses `Browser.grantPermissions` over Cypress's CDP automation channel, so it needs a Chromium-family browser.
- **`stubWindowOpen()`**: Stubs `win.open` on the current window and aliases it `@windowOpen`.
- **Global `Cypress.Chainable` augmentation**: Declares typings for all six commands.
- **Module state**: `currentStep` and `browserClock`. A `beforeEach` resets each of them so neither leaks between tests.

## Relationships
- `scripts/e2e/step-prefix.ts`: supplies `prefixWithStep(message, step)`, which the `fail` handler uses to build the prefixed message.
- `tests/support/stub.ts`: supplies `asStub`, which wraps each command implementation so it type-checks against Cypress's `CommandFn` types.
- `tests/support/e2e/e2e.ts`: listed as a graph neighbour. This file does not import it, and nothing in this file shows how the two interact.

## Notes
- `travel`, `runJob` and `travelEverywhere` read `liveProfile` and `apiUrl` from `cy.env`. When `liveProfile === true` they throw and tell you to open the test with `cy.skipUnlessDemo()`.
- The server clock only moves forward. A jump past a day ends a `loginAs` session, and a staff or admin session ends after 30 minutes idle. TTL indexes never move.
- `travel` only moves the clock and runs no job. Trigger the reaction separately, for example with `runJob`.
- The browser clock is Date-only, so timers keep running. To have the page start on it, install it before `cy.visit`.
- Job names use `-` in place of `:`, so `sweep:reservations` becomes `sweep-reservations`.
- `grantClipboard` must be called after `cy.visit()`. `stubWindowOpen` must be called after `cy.visit()` and again after a full reload, because the stub lives on the current `window`.
