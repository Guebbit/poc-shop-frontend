---
source: tests/e2e/specs/journeys/ac5-changed-my-mind-about-my-email.cy.ts
generated_at: 2026-12-14T13:47:57.126671+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac5-changed-my-mind-about-my-email.cy.ts

## Purpose
A Cypress end-to-end journey (AC5) for an account with a pending, unconfirmed email change. It checks three behaviours. First, resending the confirmation mail replaces the earlier link, so only the newest link counts. Second, cancelling kills every mailed link and the old address still signs in. Third, an address another account holds is refused in plain words. The file is tagged `// requires-module: account`. It starts from the seeded `pendingEmail` persona, so the pending state is not typed in through the UI.

## Key elements
- `ADDRESS_PATTERN`: a regex that pulls the pending address out of the notice text, so the test doesn't hardcode it.
- `PAST_THE_COOLDOWN_MS` (61 s) and `COUNTDOWN_TIMEOUT_MS` (70 s): the resend cooldown plus a margin, and the wait limit for a live run.
- `NOTICE_SUBJECT`: the English subject of the notice mailed to the old address ("Your email address is changing").
- `RESEND`: the selector for the pending notice's resend button.
- `pastTheCooldown()`: lets the cooldown expire.
  - On the demo backend it calls `cy.travel(...)` and reloads `/en/profile`.
  - When `liveProfile` is true it waits for the button to become enabled.
- `noticesSent()`: counts the mailbox subjects that contain `NOTICE_SUBJECT`, using `cy.sentSubjects()`.
- `pressResend()`: waits for the resend button to be enabled, then clicks it.
- `confirmFromLink(link)`: visits a mailed link and clicks `email-change-submit`.
- The single `it` runs these steps in order:
  1. The profile names the pending address.
  2. Resend mails only the new address (template `account.verify-request`), and no extra notice goes to the old address.
  3. The button is disabled and shows "Resend in".
  4. A press inside the cooldown (after a reload) shows a worded error, not "Too Many", and the countdown resumes.
  5. After the cooldown, a resend produces a second link, and the first link now fails with `email-change-confirm-error`.
  6. Cancel removes the notice, and the second link fails as well.
  7. After logout and login, the old email is still the account's address and no notice shows.
  8. Typing the `editor` account's email into the change form gives a worded error (not "Conflict") and parks nothing.

## Relationships
- `tests/support/e2e/commands.ts`: supplies the `expectMailTemplate` and `mailedLinkUrl` imports. The test also calls custom Cypress commands such as `restore`, `loginAs`, `logout`, `accountOf`, `emailTo`, `sentSubjects`, `skipUnlessMailbox`, `travel` and `step`. The file doesn't show where these are defined.
- `tests/support/e2e/steps.ts`: supplies `carriesAnotherLink(firstLink)`. It is passed to `cy.emailTo` as the matcher for the second mail, the one whose link differs from the first.

## Notes
- The test skips itself when there is no mailbox (`cy.skipUnlessMailbox()`).
- Resend uses its own call, `POST /account/email-change/resend`. A PATCH with the already-parked address is ignored by the backend. The resend mails only the new address, at most once a minute.
- A freshly loaded page has no countdown, so the in-cooldown press is simulated by reloading. The error then comes from the 429's `retryAfter`.
- The `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again to reset state.
- The selectors use `data-test` attributes.
