---
source: tests/e2e/specs/journeys/ac21-it-was-not-me.cy.ts
source_sha256: b1141264b870cf5f4797f38816a39c7efcde1fe17467bee3e545e0d37f2a7086
context_sha256: c4a8f420ab89daa749483dd64d1a568fe90f00c8b802d2358728ea8945885d5b
generated_at: 2026-12-14T13:46:18.603796+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac21-it-was-not-me.cy.ts

## Purpose
Cypress end-to-end journey "AC21 · It was not me". It walks the scenario where someone with a stolen session changes the account's email address. The old address receives a notice with an undo link. The test checks that the undo restores the account both while the change is pending and after it was confirmed. It also checks that only the newest request's link counts, that a spent link is dead, and that the thief's session is cut. The file is tagged `// requires-module: account`.

## Key elements
- **Constants** `FIRST`, `SECOND`, `THIEF`: the three target addresses. `ONE_CHANGE_APART_MS` (61 s) respects the backend's `EMAIL_CHANGE_TOO_SOON` limit. `NOTICE` is the mail template `account.email-change-notice`.
- **`requestChangeTo(address)`**: visits `/en/profile`, submits the new address, and waits for the pending-email notice to show it.
- **`newUndoLink(oldAddress, known)`**: waits for the newest notice to the old address whose link isn't in `known`, checks its template, and returns the mailed link.
- **`confirmLinkOf(address)`**: returns the link in the `account.verify-request` mail sent to the new address.
- **`spendUndo(link)` / `spendConfirm(link)`**: visit home first, then the link, then press the undo or confirm button. Visiting home first matters because links differ only in the `#token=` fragment, which doesn't reload a page.
- **The single `it`** calls `cy.skipUnlessMailbox()`, then runs these steps in order:
  1. Open a session in the browser and on a second device, then request a change to `FIRST`. Check the notice's subject and that it names the new address.
  2. Request `SECOND`. The older undo link now errors.
  3. Undo the pending `SECOND` change. The signed-in tab is logged out, the device refresh returns 401, and both confirm links fail.
  4. Sign in with the old address. Nothing is pending.
  5. Change to `THIEF` and confirm it. The old address can no longer log in, but the thief can.
  6. Spend the undo. The address returns to the seed address, the thief can't log in, and the thief's device gets 401.
  7. Spend the same undo link again. It errors and the profile still shows the seed address.

## Relationships
- `tests/support/e2e/harness.ts`: `loginDevice`, `refreshDevice` and `requestAsDevice` act as a second, API-level session.
- `tests/support/e2e/commands.ts`: `byTemplate`, `expectMailTemplate` and `mailedLinkUrl` select and read mails.
- `tests/support/e2e/security-steps.ts`: `letTimePass`, `loginDeviceWith` and `submitLoginForm`.
- `tests/support/e2e/steps.ts`: `carriesAnotherLink` filters out already-seen links.
- `scripts/e2e/mail-message.ts`: `mailMentions` checks that the notice names the new address.
- `scripts/e2e/mail-filters.ts` is listed as a neighbor, but this file doesn't use it directly.

## Notes
- The test needs a mailbox. The notice goes to the old address and the proof goes to the new one.
- `letTimePass` is used to space the changes a minute apart, and a live run waits it out.
- The seven-day undo-link expiry and the freed-address race are deliberately not covered. The backend's integration tests pin them, and a week-long time jump would end every session in the shard.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
