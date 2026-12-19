---
source: tests/support/e2e/commands.ts
source_sha256: aefd0d5ea8f8fab99dbe081137992fcaedc434ee32a8b52b531341d6f38453c5
context_sha256: f8c13a9f314a4078dfb3032b19262e4f78b351518717c66efd88b39a208bfa41
generated_at: 2026-12-19T12:09:26.969191+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/commands.ts

## Purpose
Defines the project's custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.emailTo`, and others). It also augments Cypress's global `Chainable` type so specs can call them with typing. The commands wrap the common e2e chores: resetting backend data, signing in, reading mailed emails, waiting for the network to settle, freezing the page for visual snapshots, running accessibility checks, and navigating the app shell. The same specs are meant to run against both the "demo" and "live" backend profiles.

## Key elements
- **Timeout constants**
  - `DEMO_RESET_TIMEOUT_MS` is 30s.
  - `APP_READY_TIMEOUT_MS` is 15s.
  - `LIVE_RESET_TIMEOUT_MS` is 60s.
- **`declare global { namespace Cypress { interface Chainable } }`** declares the typed command surface.
- **Data and session commands**
  - `restore(scenario?)` resets the data to a named scenario. The demo profile POSTs `/__test/restore`. The live profile runs the backend's restore command, which needs `LIVE_RESET_COMMAND` in `.env`. It also clears the browser HTTP cache (Chromium only).
  - `loginAs(role?)` logs in through the real UI.
  - `loginAsFast(role?)` makes one `POST /account/login` and sets the `isAuth` hint cookie. The next `cy.visit()` restores the session from the refresh cookie.
  - `switchUser(role?)` swaps users in the same tab with no reload. It goes through the account menu logout, the nav login link and the login form.
  - `logout()` ends the session through the account menu.
- **Network and visual commands**
  - `trackNetwork()` and `settleNetwork()` count API requests and wait until none are in flight for two consecutive polls. `trackNetwork()` must be called before `cy.visit()`.
  - `freezeAnimations()` removes transitions and animations.
  - `freezeForVisual(isoTime?)` freezes the clock, animations, caret and dev-server overlay.
  - `compareSnapshot(name)` screenshots the viewport and compares it with a baseline in the `__snapshots__` folder beside the spec. It creates the baseline if none exists.
  - `checkPageA11y(context?)` runs axe. It fails only on `serious` or `critical` violations and logs the rest.
- **Profile gating**
  - `skipUnlessLive()`, `skipUnlessDemo()` and `skipUnlessMailbox()` skip a test unless the matching profile or mailbox is available.
- **Mail commands**
  - `emailTo(address, matches?)` returns the newest email to an address. It reads the demo `/__test/emails` outbox or, live, Mailpit's HTTP API, and returns a `MailedEmail`.
  - `emailAbout(subject)` finds the newest email whose subject contains the given text.
  - `sentSubjects()` lists every subject currently in the mailbox, for "not sent" assertions.
- **Navigation commands**
  - `navigateTo(path)` follows a desktop nav-bar entry by its `href`, since the bar is icon-only.
  - `navigateViaMenu('account' | 'admin', path)` follows an entry in the account or admin menu.
  - `goToCart()` opens the cart.
  - `textareaIn(testId)` returns the textarea inside a `data-test` wrapper.

The visible portion of the file ends partway through the type declarations. The command implementations and any further commands are not shown.

## Relationships
- Imports `E2ERole` from `../scenario-description`, `loadScenario` and `seedAccount` from `./scenario`, `asStub` from `../stub`, and `answerChallengePage` from `./login-challenge`.
- Imports `withScenario` from `scripts/e2e/reset-command`, which supports the live-profile restore.
- Imports `parseMailpitMessage` and the `MailedEmail` type from `scripts/e2e/mail-message`. These turn Mailpit responses into the same shape as the demo outbox. The `MailFilter` type used by `emailTo` is declared in `scripts/e2e/mail-filters`, though its import is not visible in the shown portion.
- Imports `isContractMismatch` from `scripts/e2e/contract-mismatch`.
- Imports the `axe-core` types for `checkPageA11y`.
- The Cypress specs consume these commands:
  - `src/modules/account/tests/e2e/` (`password-reset`, `profile`, `registration`, `two-factor`)
  - `src/modules/users/tests/e2e/users.cy.ts`
  - `tests/e2e/specs/journey.cy.ts`
  - the `tests/e2e/specs/journeys/ac*` journey specs (lost phone, authenticator app, password start to finish, two-factor edge cases, stale mail link)

## Notes
- The demo and live profiles behave differently. Demo uses an in-memory database restored through `/__test/restore`, with a mail outbox at `/__test/emails`. Live uses a real database, a shell restore command, and Mailpit for mail.
- `restore('blank')` leaves no rows, so a spec that restores it must create whatever it asserts on.
- `loginAs` always starts with a fresh `cy.visit` to `/en/login`. Use `switchUser` to prove a same-tab handoff works.
- Call `trackNetwork()` before `cy.visit()`. An intercept registered after navigation misses the requests the page fires on mount.
- The nav bar is icon-only, so use `navigateTo` with an `href` rather than a translated label.
