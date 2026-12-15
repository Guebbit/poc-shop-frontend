---
source: tests/e2e/specs/journeys/at11-a-staff-member-walks-away.cy.ts
source_sha256: 8e4b42ea212faf988b87a40dd8870c84e15cbc98513eede724b2013a6dd3c9f1
context_sha256: bad4e72431e22a76019b2e8f6716a7ce98306932ab12224c80a22234724585fd
generated_at: 2026-12-14T13:49:32.315929+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/at11-a-staff-member-walks-away.cy.ts

## Purpose
Cypress end-to-end journey "AT11 · A staff member walks away". It checks idle-session handling. A customer's session never idles out. A staff member's session ends after 30 minutes without a request. Two minutes before that, the page shows a "Still there?" dialog. "Stay signed in" keeps the session, and ignoring the dialog signs the tab out and redirects to login with a `continue` parameter. The server is the authority: a request after the limit is refused with `SESSION_IDLE` even if the tab never noticed. The spec runs only in demo mode and needs the `account` module (`// requires-module: account`).

## Key elements
- **Constants**
  - `PAST_IDLE_MS`: 31 minutes.
  - `BEFORE_WARNING_MS`: 27 minutes.
  - `INTO_WARNING_MS`: 90 seconds.
  - `ENDED`: the "session ended after a period of inactivity" toast text.
  - `SIGN_IN`: regex matching `/account/login` and `/account/login/2fa`.
  - `DIALOG`: the `[data-test=idle-session-dialog]` selector.
- **Test: customer is never asked.** `loginAs('user')` returns `activity.idleTimeoutSeconds` as `undefined`. After 31 minutes there is no dialog, and the profile page still loads.
- **Test: staff asked, can stay, signed out if ignored.**
  - `loginAs('manager')` returns `idleTimeoutSeconds` of 1800. The first `signIn` answer is the code challenge and the second opens the session.
  - One 27 min + 90 s jump shows the `alertdialog` titled "Still there?".
  - "Stay signed in" (`idle-session-stay`) dismisses it and restarts the clock. A further 25 minutes shows no dialog.
  - After another 31 minutes the `ENDED` toast appears and the URL contains `/login` and `continue`.
  - Signing in again with the manager's email and password, plus the TOTP code via `answerChallengePage` when a `totpSecret` exists, returns to `/en/profile`.
  - The sessions list then shows exactly one session.
- **Test: server decides.** After `loginAs('manager')` and `loginDevice('manager')`, only the server clock moves (`cy.travel`). The tab shows no dialog until the next menu click, which gives the `ENDED` toast and the login page. The second device is then refused with 401 and `SESSION_IDLE`. It uses `refreshDevice` in `jwt` session mode and `requestAsDevice(..., 'GET', '/account')` otherwise.
- **Test: "Sign out" in the prompt** (`idle-session-leave`) leaves at once. The login link appears and the user menu disappears.

## Relationships
- `tests/support/e2e/login-challenge.ts`: provides `answerChallengePage`, which completes the staff TOTP code step on the login page after a re-sign-in.
- `tests/support/e2e/harness.ts`: provides `loginDevice` (a second signed-in device), `requestAsDevice` (an authenticated request as that device) and `refreshDevice` (a token refresh as that device). These are used to check server-side refusal outside the browser tab.
- The spec also relies on custom Cypress commands defined elsewhere: `skipUnlessDemo`, `restore`, `loginAs`, `accountOf`, `step`, `navigateViaMenu`, `travel` and `travelEverywhere`.

## Notes
- `cy.travelEverywhere` moves both the browser `Date` and the demo server clock. `cy.travel` moves only the server clock. The dialog counts on the browser clock and the server enforces on the demo clock.
- The warning test makes a single time jump on purpose. A request made halfway would count as activity and restart the idle clock.
- The passive polls and the cross-tab activity share are deliberately not covered. The file says unit and integration tests pin them and a test cannot compress them.
- `PAST_IDLE_MS` assumes the staff default `NODE_SESSION_IDLE_TIME_STAFF` of 1800 s.
