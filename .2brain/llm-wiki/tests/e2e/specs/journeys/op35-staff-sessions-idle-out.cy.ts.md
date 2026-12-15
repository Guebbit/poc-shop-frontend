---
source: tests/e2e/specs/journeys/op35-staff-sessions-idle-out.cy.ts
source_sha256: 427954cb13cbf2785207f9b7d3597c27734cac39971d7876d6fc92527f53595a
context_sha256: 0bed891837041667daaa9beca7ec18336007c9e8c43097c082c532dde6e5ff76
generated_at: 2026-12-14T14:16:08.024878+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op35-staff-sessions-idle-out.cy.ts

## Purpose
Cypress end-to-end journey "OP35" checking that a warehouse (staff) session idles out after the server-published limit, while a shopper session across the same stretch of time stays signed in. Time is advanced by moving the demo backend's clock, so the test is demo-only and is skipped otherwise. It is tagged `// requires-module: account, inventory`.

## Key elements
- `PAST_LIMIT_MS` (60,000 ms): slack added beyond the limit so the time jump lands clearly past it.
- `TouchAnswer`: the slice of the touch response used, `idleTimeoutSeconds?: number`.
- `idleLimitMs()`: logs a `warehouse` device in, POSTs `/account/sessions/current/touch`, asserts `idleTimeoutSeconds` is a number, and yields it in milliseconds. The limit is never hard-coded.
- The `describe` block (`OP35 · …`):
  - `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
  - The single test runs `cy.skipUnlessDemo()` and signs in as `warehouse` via `cy.loginAs`. It opens `/en/inventory` and checks `#inventory-page`. It then logs in a `user` (shopper) device and reads the limit. It calls `cy.travel(limitMs + PAST_LIMIT_MS)`. It then checks that `refreshDevice(shopper)` returns status 200. Finally it revisits `/en/inventory` and expects `#login-page`.
  - Progress is narrated with `cy.step(...)`.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDevice`, `refreshDevice` and `requestAsDevice`, which this file imports and uses for the device-level (API) sessions for the worker and shopper.
- `scripts/testing/report-results.ts`: no interaction is visible in this file.

## Notes
- The "Still there?" prompt is deliberately not exercised. The page's own background reads count as activity on a browser-moved clock, so it never reaches the last two minutes in a run.
- The custom commands `cy.restore`, `cy.skipUnlessDemo`, `cy.loginAs`, `cy.travel` and `cy.step` are used but not defined here.
