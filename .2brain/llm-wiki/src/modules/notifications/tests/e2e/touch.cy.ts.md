---
source: src/modules/notifications/tests/e2e/touch.cy.ts
source_sha256: 4fef9884e5daf1e5e7d1e9a4cc34fbf91c6634c7e92e080c90081659ca7f1e51
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T11:41:46.916927+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/e2e/touch.cy.ts

## Purpose
A Cypress end-to-end spec that checks the notifications bell works under touch input. It taps the bell at tablet width and expects the notifications panel to open. It sits in the notifications module, not in the shell's touch spec, so a build without this module does not run it.

## Key elements
- `describe('notifications touch')`: the only suite in the file.
- Test `opens the notifications panel by a tap at tablet width`:
  1. Logs in with `cy.loginAs('user')`.
  2. Visits `/en`.
  3. Calls `applyViewport('tablet')`.
  4. Waits for an `h1` to exist.
  5. Taps `[data-test=notifications-bell]` with `.tap()`.
  6. Asserts `[data-test=notifications-panel]` is visible.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts` (shared e2e support code). The spec uses it to switch to the `'tablet'` viewport after the page loads.

## Notes
- `cy.loginAs` and `.tap()` are used without being imported. Their definitions are not in this file.
- The viewport is applied after `cy.visit`, and the `h1` existence check follows it. Only the order is visible in the file. Its purpose is not stated.
- The selectors are `data-test` attributes: `notifications-bell` and `notifications-panel`.
