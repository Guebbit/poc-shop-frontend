---
source: tests/support/e2e/commands.ts
<<<<<<< HEAD
source_sha256: 806801a45da683af4f57c5c86dbdb202f00b56b9e1515658918989e53c2b916b
context_sha256: f8c13a9f314a4078dfb3032b19262e4f78b351518717c66efd88b39a208bfa41
generated_at: 2026-12-14T14:25:36.332728+00:00
=======
source_sha256: 9805c81e348cea7a15d0d192c4f25dc46af18e4083a5fdd8dea5bb76aa6fa520
context_sha256: 59818c1c293af5a08e0218d42b2e6e39c9f6ed9b0781a5e00c21bca42bb62503
generated_at: 2026-12-19T06:30:27.549072+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/commands.ts

## Purpose
<<<<<<< HEAD
Registers the project's custom Cypress commands for end-to-end specs and declares their types by augmenting Cypress's global `Chainable` interface. It gives specs a shared vocabulary for resetting backend data, signing in, reading mailed emails, waiting for network idle, stabilising visuals, running accessibility checks and navigating the app shell. It works against two backend profiles, demo (in-memory) and live (real database, optionally Mailpit).

## Key elements
- **Timeout constants**: `DEMO_RESET_TIMEOUT_MS` (30s), `APP_READY_TIMEOUT_MS` (15s) and `LIVE_RESET_TIMEOUT_MS` (60s). The live reset is slower because the backend rebuilds the shop through several hundred real requests.
- **`declare global { namespace Cypress { interface Chainable } }`**: the typings for every custom command below.
- **Data and session**
  - `restore(scenario?)` resets backing data to a named scenario. The demo profile POSTs `/__test/restore`. The live profile runs the backend's restore command from `LIVE_RESET_COMMAND`. It also empties the browser's HTTP cache (Chromium only) and makes `cy.subjectId()` answer for the restored scenario.
  - `loginAs(role?)` signs in through the real login UI.
  - `loginAsFast(role?)` makes one `POST /account/login` and sets the `isAuth` hint cookie. The next `cy.visit()` restores the session from the refresh cookie.
  - `switchUser(role?)` logs out and logs in as another user in the same tab, with no reload.
  - `logout()` ends the session through the account menu.
- **Network and visual stability**
  - `trackNetwork()` / `settleNetwork()` count API requests and wait for idle. `trackNetwork()` must be called before `cy.visit()`.
  - `freezeAnimations()` removes transitions and animations.
  - `freezeForVisual(isoTime?)` freezes the clock, animations, caret and dev-server overlay.
  - `compareSnapshot(name)` compares a screenshot with a baseline in `__snapshots__` beside the spec, and creates the baseline if none exists.
  - `checkPageA11y(context?)` runs axe and fails only on `serious`/`critical` violations.
- **Profile guards**: `skipUnlessLive()`, `skipUnlessDemo()` and `skipUnlessMailbox()` skip the current test when the running profile or mailbox does not fit.
- **Mail**
  - `emailTo(address, matches?)` returns the newest email to an address, filtered by an optional `MailFilter`. It reads the demo `/__test/emails` outbox, or Mailpit when running live.
  - `emailAbout(subject)` returns the newest email whose subject contains the text, whoever it went to.
  - `sentSubjects()` lists every subject in the mailbox, newest first, for asserting that no mail was sent.
- **Navigation**: `navigateTo(path)` follows a desktop nav-bar entry by its `href`. `navigateViaMenu('account' | 'admin', path)` follows an entry in one of the app bar's menus. `goToCart()` opens the cart. `textareaIn(testId)` finds the textarea inside a `data-test` wrapper.

## Relationships
- Imports `withScenario` from `scripts/e2e/reset-command`, which supports the live-profile restore command.
- Imports `parseMailpitMessage` and the `MailedEmail` type from `scripts/e2e/mail-message`, which normalise Mailpit messages into the shape `emailTo`, `emailAbout` and `sentSubjects` return.
- Imports `isContractMismatch` from `scripts/e2e/contract-mismatch`.
- `MailFilter`, the type of `emailTo`'s `matches` argument, belongs to the mail-filter helpers in `scripts/e2e/mail-filters`.
- Imports `loadScenario` and `seedAccount` from `./scenario`, `answerChallengePage` from `./login-challenge`, `asStub` from `../stub`, and the `E2ERole` type from `../scenario-description`.
- Consumed by the Cypress specs listed as neighbors: the account specs (`password-reset`, `profile`, `registration`, `two-factor`), the users spec, `tests/e2e/specs/journey.cy.ts` and the `journeys/ac*` specs. They call these commands for sign-in, restore and mailed-code flows.

## Notes
- Call `trackNetwork()` before `cy.visit()`. An intercept registered after navigation misses the requests the page fires on mount.
- `loginAs` always starts from a fresh `cy.visit`. Use `switchUser` to test a same-tab handoff, and use `loginAsFast` only for sweeps. A journey about signing in should use `loginAs`.
- Without `LIVE_RESET_COMMAND` in `.env`, the live profile's `restore` restores nothing. Naming a scenario needs a `{scenario}` placeholder in that command, and throws without one.
- The `blank` scenario promises no rows, so a spec that restores it must create whatever it asserts on.
- Mail-reading flows run in both profiles when a mailbox exists. Live runs need `MAILPIT_URL` and so prove real SMTP delivery.
- Navigation uses `href` rather than labels, because the bar is icon-only and labels are translated tooltips.
=======
Registers the project's custom Cypress commands for end-to-end specs and declares their types by augmenting Cypress's global `Chainable` interface. The commands cover restoring backend data to a named scenario, logging in and out, waiting for network idle, freezing the page for visual tests, accessibility checks, reading mailed emails, and skipping tests by profile. The same specs run against two profiles, "demo" (an in-memory backend) and "live" (a real backend), and these commands hide the differences between them.

## Key elements
- **Timeout constants**: `DEMO_RESET_TIMEOUT_MS` (30s), `APP_READY_TIMEOUT_MS` (15s) and `LIVE_RESET_TIMEOUT_MS` (60s). The live reset has the longest budget because it rebuilds the shop through several hundred real requests.
- **`restore(scenario?)`**: Puts the data back to a named scenario.
  - Demo profile: POSTs `/__test/restore`.
  - Live profile: runs the backend's restore command, which comes from `LIVE_RESET_COMMAND` in `.env`. Naming a scenario needs a `{scenario}` placeholder in that command, and it throws without one.
  - It also clears the browser HTTP cache (Chromium only).
  - Afterwards `cy.subjectId()` answers for the restored scenario.
- **`loginAs(role?)`**: Logs in through the real UI form, starting from `/en/login`.
- **`loginAsFast(role?)`**: Signs in with one `POST /account/login` and sets the `isAuth` hint cookie. The next `cy.visit()` restores the session from the refresh cookie. It is meant for sweeps that sign in once per persona.
- **`switchUser(role?)`**: Logs out and logs in as someone else in the same tab, with no reload. This exercises session-store and router-guard state handoff.
- **`trackNetwork()` / `settleNetwork()`**: Count API requests, then wait until none are in flight for two consecutive polls. Call `trackNetwork` before `cy.visit()`.
- **`freezeAnimations()`, `freezeForVisual(isoTime?)`, `compareSnapshot(name)`**: Support deterministic screenshots. They freeze the clock, animations, caret and dev overlay, then compare against baselines in a `__snapshots__` folder beside the spec. `compareSnapshot` creates the baseline if none exists.
- **`checkPageA11y(context?)`**: Runs axe. It fails only on `serious` and `critical` violations and logs the rest.
- **`skipUnlessLive()` / `skipUnlessDemo()` / `skipUnlessMailbox()`**: Skip a test depending on the profile. `skipUnlessMailbox` skips when the live profile has no `MAILPIT_URL`.
- **`emailTo(address, matches?)`**: Returns the newest `MailedEmail` for an address. In demo it reads `/__test/emails`, and in live it reads Mailpit's HTTP API. It fails the test when there is no email, and `matches` is an optional `MailFilter` for addresses that receive several mails.
- **`sentSubjects()`**: Lists the subjects of every email in the mailbox, newest first. It is used to assert that a mail was not sent.
- **`navigateTo(path)`, `navigateViaMenu('account' | 'admin', path)`, `logout()`**: Navigate by `href` (the nav bar is icon-only and translated) and end the session through the account menu.
- **`pickOption(activatorSelector, label)`**: Picks a Vuetify select or autocomplete option by ARIA role.
- A command that types the mailed 2FA code into a field is also declared. Its definition is cut off in the visible content.

## Relationships
- Imports `withScenario` from `scripts/e2e/reset-command`, which supports the live-profile restore command.
- Imports `parseMailpitMessage` and `MailedEmail` from `scripts/e2e/mail-message` to turn Mailpit responses into the shared email shape.
- Imports `isContractMismatch` from `scripts/e2e/contract-mismatch`.
- `MailFilter` is the type used by `emailTo`. The `scripts/e2e/mail-filters` neighbor is probably its source, but the visible imports don't show this.
- Imports `loadScenario` and `seedAccount` from `./scenario`, `answerChallengePage` from `./login-challenge`, `asStub` from `../stub`, and the `E2ERole` type from `../scenario-description`.
- The account specs (`password-reset`, `profile`, `registration`, `two-factor`), the users spec and the `ac*` journey specs under `tests/e2e/specs/journeys/` are the consumers. They call these commands for restore, login, mailbox reads and profile-based skipping.

## Notes
- `trackNetwork()` must run before `cy.visit()`, or the page's mount-time requests are missed.
- Live-only tests should open with `cy.skipUnlessLive()`. Tests that read mailed codes or links should open with `cy.skipUnlessMailbox()`, so the live run proves real SMTP delivery.
- `blank` is a scenario with no rows at all, so a spec that restores it must create whatever it asserts on.
- `loginAs` always does a fresh `cy.visit`, so it can't prove a same-tab handoff works. Use `switchUser` for that.
>>>>>>> core
