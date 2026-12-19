---
source: src/modules/notifications/tests/e2e/touch.cy.ts
source_sha256: d0ade3010d8b55a03f57946486abe743bce13bfaa0d65f34c3fed7d4575d42d4
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-19T11:30:39.840400+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/e2e/touch.cy.ts

## Purpose
A Cypress end-to-end spec that checks the notifications bell under touch input: a tap at tablet width opens the notifications panel. It lives in the notifications module, not in the shell's touch spec, so a build without this module does not run it. The file's header cites a touch-testing document under `docs/build/`.

## Key elements
- `describe('notifications touch')`: the only suite in the file.
- `beforeEach`: visits `/en`, then calls `cy.restore()`.
- Test `opens the notifications panel by a tap at tablet width`:
  - Logs in with `cy.loginAs('user')` and visits `/en` again.
  - Calls `applyViewport('tablet')`.
  - Waits for an `h1` to exist.
  - Taps `[data-test=notifications-bell]` with `.tap()`.
  - Asserts that `[data-test=notifications-panel]` is visible.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts` (shared e2e support) and uses it to set the tablet viewport.

## Notes
- The viewport is applied after login and the second `cy.visit('/en')`. The test then waits for an `h1` before tapping.
- Selectors rely on the `data-test` attributes `notifications-bell` and `notifications-panel`.
- The test calls `cy.restore`, `cy.loginAs` and `.tap()`. Their definitions are not in this file.
