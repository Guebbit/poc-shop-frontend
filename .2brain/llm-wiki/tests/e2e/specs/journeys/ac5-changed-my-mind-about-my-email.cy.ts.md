---
source: tests/e2e/specs/journeys/ac5-changed-my-mind-about-my-email.cy.ts
source_sha256: 6006853189f616132cf3f28e9b7467987987fe8472562a189a41e6eb961a8e17
context_sha256: 9948f77ac4417fa50845b086776789aee720e65f0c2c734610b50a2c75a98f99
generated_at: 2026-12-19T12:04:08.390916+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac5-changed-my-mind-about-my-email.cy.ts

## Purpose
A Cypress end-to-end journey (AC5) for an account with an unconfirmed email change. It checks that the user can resend the confirmation mail, that only the newest link works, and that cancelling kills every mailed link while the old address still signs in. It also checks that an address held by someone else is refused in plain words. The file requires the `account` module and starts from the seeded `pendingEmail` persona.

## Key elements
- `describe('AC5 · …')` with a `beforeEach` that visits `/en`, calls `cy.restore()`, then visits `/en` again. It holds one long `it` that walks the journey in `cy.step` stages:
  1. The profile notice names the pending address.
  2. Resend mails the new address, and the old address gets no second notice.
  3. The button is disabled and counts down ("Resend in").
  4. A press inside the cooldown is refused in words and counts down again.
  5. After the cooldown, resend replaces the link, and the first link no longer confirms.
  6. Cancel removes the notice, and the newest link then fails too.
  7. The old address still signs in and is still the account's address.
  8. An address held by `editor` is refused, and nothing is parked.
- `ADDRESS_PATTERN` is a regex that pulls the pending address out of the notice text.
- `PAST_THE_COOLDOWN_MS` (61 s) and `COUNTDOWN_TIMEOUT_MS` (70 s) are the time constants for the cooldown.
- `NOTICE_SUBJECT` is the subject of the notice sent to the old address ("Your email address is changing").
- `RESEND` is the selector for the resend button, `[data-test=pending-email-resend]`.
- `pastTheCooldown()` has two modes. On the demo backend it calls `cy.travel(...)` and reloads the profile. With `liveProfile` set, it waits for the button to become enabled.
- `noticesSent()` counts mailbox subjects that contain `NOTICE_SUBJECT`.
- `pressResend()` clicks the resend button once it is enabled.
- `confirmFromLink(link)` visits a mailed link and presses `[data-test=email-change-submit]`.

## Relationships
- `tests/support/e2e/commands.ts` supplies `expectMailTemplate` and `mailedLinkUrl`, which the test imports. They check the mail's template and extract the link from a mail.
- `tests/support/e2e/steps.ts` supplies `carriesAnotherLink`, a predicate the test passes when fetching the second mail, the one whose link differs from the first.

## Notes
- Resend uses `POST /account/email-change/resend` (JB15). A PATCH with the already-parked address is ignored by the backend. Resend mails only the new address, at most once a minute.
- Cooldown handling differs by backend. The demo backend's clock is moved and the page reloaded, because a reload drops the browser's countdown. A live backend has no movable clock, so the test waits out the real countdown.
- The test skips itself when no mailbox is available (`cy.skipUnlessMailbox()`).
- The notice subject is matched against the `en` copy.
- Error assertions check that the message is non-empty and does not contain raw status text ("Too Many", "Conflict"), so failures must be worded for people.
