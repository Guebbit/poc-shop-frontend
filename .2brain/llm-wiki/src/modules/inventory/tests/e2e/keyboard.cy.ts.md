---
source: src/modules/inventory/tests/e2e/keyboard.cy.ts
source_sha256: 5b07d69bd85978c0b1fe073a3b93127716926b34e67438db6e3ba5c0fc8c4e8e
context_sha256: 448c1fc805167aeea2f0a17e4211af1ede0cb501c8bb3b02b5663c0e6cf453c8
generated_at: 2026-12-14T11:18:41.544499+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/e2e/keyboard.cy.ts

## Purpose
A Cypress end-to-end test that checks the keyboard behavior of the stock board's preorder-allowance dialog. The dialog is a modal that follows the WAI-ARIA Dialog pattern. Focus moves into it on open. Tab stays inside it. Escape closes it without writing anything. Focus returns to the button that opened it. The warehouse account is the one that sets allowances.

## Key elements
- `describe('inventory dialogs by keyboard')`: the test suite.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then logs in with `cy.loginAs('warehouse')`.
- The `it` test, "the allowance dialog traps Tab, closes on Escape and hands focus back":
  - Visits `/en/inventory`.
  - Waits until at least one `[data-test=level-row]` exists.
  - Calls `expectDialogKeyboardPattern` with two selectors: the opener button and the dialog.
    - Opener: `tbody tr:nth-child(1) [data-test=level-backorder-limit]`, which is the first row's backorder-limit button.
    - Dialog: `[data-test=backorder-limit-dialog]`.

## Relationships
- Imports `expectDialogKeyboardPattern` from `tests/support/e2e/dialog-keyboard.ts`. That shared helper runs the actual keyboard assertions. This file only supplies the page setup and the two selectors.

## Notes
- The opener selector is a plain native selector, not a Cypress chain. A comment in the file says the helper also asks the document whether the opener survived the dialog.
- The test targets the first table row only.
