---
source: tests/e2e/specs/contract-hook.cy.ts
source_sha256: 7d92d436764657e22c6a32ae364a9043e0cf7c40d686aeceec54c4382214b4d2
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:42:42.525918+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/contract-hook.cy.ts

## Purpose
A positive control for the global `[contract]` hook defined in `tests/support/e2e/commands.ts`. A hook that never fires looks the same as a suite with no drift. This spec deliberately logs a contract-mismatch line to the page's `console.error` and requires the running test to fail on it. The spec catches that failure and turns it into a pass. Its module marker is `requires-module: none`.

## Key elements
- `describe('Contract hook')` with one test, `fails the running test when the page logs a contract mismatch`. It uses Mocha's `done` callback.
- `expectContractFailure(error)` asserts that `error.message` contains `[contract]`, calls `done()`, and returns `false`. Returning `false` stops Cypress from failing the test on that error.
- `cy.on('fail', ...)` and `cy.on('uncaught:exception', ...)` both register `expectContractFailure`. The hook's failure can reach Cypress either as a failed command or as an uncaught exception from the page's own `setTimeout`. Both paths go through the same check, as in layout-checks.
- A `cy.window().then(...)` block returns a `Cypress.Promise`. It calls `win.console.error('[contract] X does not match the schema')`, then resolves via `win.setTimeout(resolve, 500)`.
- A final `cy.then(...)` calls `done(new Error(...))`. It runs only if the hook let the mismatch pass.

## Relationships
No graph neighbors: the file has no dependency-graph connections to other files. Its header comment names the global `[contract]` hook as the thing under test, but the spec does not import it.

## Notes
- The test passes only if an error whose message contains `[contract]` is raised before the 500 ms timer resolves.
- The promise resolves from a page timer queued after the hook's own. The hook's deferred throw has therefore already run by the time the promise settles. Reaching the final `cy.then` means the hook never fired, and the test fails.
- If the hook breaks, the failure comes from the final `cy.then` as `the hook let a [contract] mismatch on console.error pass`.
