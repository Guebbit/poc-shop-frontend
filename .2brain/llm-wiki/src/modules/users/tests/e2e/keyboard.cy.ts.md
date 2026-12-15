---
source: src/modules/users/tests/e2e/keyboard.cy.ts
source_sha256: cd24d7bf552e50eab349563f7533989190b342ad710eb4b00c2f079540f1d3b6
context_sha256: 448c1fc805167aeea2f0a17e4211af1ede0cb501c8bb3b02b5663c0e6cf453c8
generated_at: 2026-12-14T13:07:24.721668+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/e2e/keyboard.cy.ts

## Purpose
A Cypress end-to-end spec that checks the keyboard behavior of the users module's access dialog. The dialog follows the WAI-ARIA modal Dialog pattern. Focus moves into the dialog on open and Tab stays inside it. Escape closes it without writing anything, and focus returns to the opener.

## Key elements
- `describe('users dialogs by keyboard')`: the test suite.
- `beforeEach`: visits `/en`, restores state, then logs in as `admin`.
- Test `the manage-access dialog traps Tab, closes on Escape and hands focus back`:
  - It looks up an account in the `user` role.
  - It visits `/en/users/<account.id>`.
  - It calls `expectDialogKeyboardPattern('[data-test=user-manage-access]', '[data-test=user-access-dialog]')`. The first selector is the opener and the second is the dialog.

## Relationships
- Imports `expectDialogKeyboardPattern` from `tests/support/e2e/dialog-keyboard.ts`. That shared helper runs the keyboard checks, and this spec supplies only the page setup and the two `data-test` selectors.

## Notes
- The spec runs as `admin` against the `/en` locale.
- The file itself has no assertions. All keyboard assertions live in the shared helper.
- The target account is looked up by role (`user`), not hard-coded.
