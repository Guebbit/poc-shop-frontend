---
source: src/modules/account/tests/e2e/keyboard.cy.ts
source_sha256: d6149885a6db3afa71ecbf6e14b0fc97030644971f18ab36f213ac4c3bd824f9
context_sha256: 4d12ccdc707161f014ff4cdb5f91eada693a7569d14671d98ba1b0937a34a338
generated_at: 2026-12-14T10:21:06.311295+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/keyboard.cy.ts

## Purpose
Cypress end-to-end spec for the keyboard behaviour of the account's three persistent two-factor dialogs: enrolling a factor, the one-time backup codes, and the code prompt that guards removing a factor. These dialogs must not close on Escape, since dismissing would lose a half-made enrolment or the only view of the backup codes. The spec therefore replaces the generic `expectDialogKeyboardPattern` with its own assertions.

## Key elements
- `ACTIVE_OVERLAY` — constant `.v-overlay--active`, the element Vuetify gives every open dialog. Focus must never leave it.
- `expectEscapeLeavesItOpen(dialog)` — helper that takes the dialog's content selector. It checks the dialog is visible, presses Escape and checks it is still visible. It then presses Tab and Shift+Tab, and after each checks that the focused element is inside `ACTIVE_OVERLAY`. The spec's own assertions make no write check.
- `describe('two-factor dialogs by keyboard')` — has a single test that walks all three dialogs in sequence.
  - `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
  - The test skips unless a mailbox is available (`cy.skipUnlessMailbox()`), logs in as `user`, and seeds that account.
  - **Enrolment dialog:** opens from `two-factor-add-email` and is checked via `two-factor-enroll`.
  - **Backup-codes dialog:** reached by typing the mailed code and confirming. It is checked via `two-factor-backup-codes`. The test then closes it with its own buttons (`backup-codes-confirm-saved`, then `backup-codes-continue`) and asserts it no longer exists.
  - **Code prompt:** opened by clicking `two-factor-remove-email` and then `app-dialog-confirm`. It is checked via `two-factor-code-prompt-input`, scoped under `ACTIVE_OVERLAY`.

## Relationships
- Imports `seedAccount` from `tests/support/e2e/scenario.ts` and uses it to get the seeded `user` account's `email`.

## Notes
- A persistent dialog closes only through its own buttons. The account's other specs press those buttons, so this spec does not cover closing, apart from the backup-codes step.
- The removal flow asks for confirmation first, and only then opens the code prompt.
