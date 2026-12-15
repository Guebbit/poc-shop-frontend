---
source: tests/e2e/specs/journeys/ac18-a-bot-shaped-login.antibot.cy.ts
source_sha256: 26e21bec99b97073d4cfbae9d404fcc8134acc6d61e1d0b5e1ac5852f5efdb82
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:45:31.368304+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac18-a-bot-shaped-login.antibot.cy.ts

## Purpose
A Cypress end-to-end journey (AC18) that checks the human check (an Altcha widget) appears only when it should. On the login page it appears after three wrong passwords, with the fourth try. Password reset and signup require it from the start and reject a send that lacks its token. The file runs only in the antibot shard and needs the `account` and `users` modules (`// requires-module: account, users`).

## Key elements
- `OWNER`: a mutable `{ email, password }` placeholder. The test fills it from the seeded `secondUser` account when it starts.
- `NEWCOMER`: a signup identity whose email includes `Date.now()`, so the address is unique.
- `attemptLogin(password)`: clears and fills the email and password fields with `OWNER.email` and the given password, then submits the form. It does not expect a redirect.
- The single `it` runs these steps in order:
  1. Three wrong logins each show `login-error`, and `human-check-altcha` does not exist.
  2. The fourth wrong login shows the widget, and the path stays `/en/login`.
  3. After `solveHumanCheck()`, the right password signs in. The test then asserts that the URL no longer contains `/login` and that the nav login link is gone, and it logs out.
  4. On `/en/password-reset`, the widget is present from the start. A submit without a token gets a 403 on `**/account/password/reset` and shows the request error. After solving the check, the same request returns 2xx.
  5. On `/en/signup`, the widget is present from the start. `fillSignupForm` without a token gets a 403 on `**/account/signup`. After solving the check, the signup returns 2xx and `#home-page` exists.

## Relationships
- Imports `fillSignupForm` and `solveHumanCheck` from `tests/support/e2e/steps.ts`. It uses them to fill the signup form and to solve the Altcha widget.

## Notes
- The check appears after three misses, which is half of the backend's failure budget of 6. Failures are counted per address.
- The seeded `secondUser` is used because no other antibot journey signs in as that user. A shared account would carry its failure count into other tests. Admins can no longer create accounts with a password, so a dedicated account is not an option.
- `OWNER` is assigned inside the `cy.accountOf(...).then` callback. Cypress queues commands, so code outside the callback would read the empty placeholders.
- `beforeEach` visits `/en`, restores state, then visits `/en` again.
