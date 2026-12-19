---
source: tests/e2e/specs/journeys/ac22-i-disconnected-the-provider.cy.ts
source_sha256: ec3319011c6e503a3da6ed7ef23422d4899f1db0b21cec0cedc1cb56d16f76e1
context_sha256: 43012dda9eb0d52ca6745e47691c2640f7da0db9c4a845ce12ae91ff5615e021
<<<<<<< HEAD
generated_at: 2026-12-14T13:46:34.595965+00:00
=======
generated_at: 2026-12-19T06:28:46.844310+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac22-i-disconnected-the-provider.cy.ts

## Purpose
<<<<<<< HEAD
Cypress end-to-end journey "AC22 · I disconnected the provider". It checks that an account with both a password and a connected OAuth provider can remove the provider. The removal asks for the password again once the fresh-login window has lapsed. The owner is mailed about the change. The password keeps working. A reset mail says no provider is connected. The provider's own sign-in is then refused until the owner reconnects it from a signed-in profile. The spec runs against the demo build only.
=======
Cypress end-to-end journey "AC22 · I disconnected the provider". It covers an account that has both a password and a connected OAuth provider, then removes the provider. It checks that the password keeps working, that a reset mail says no provider is connected, and that the provider can no longer sign in until the owner reconnects it from a signed-in profile. It requires the `account` module and runs on the demo build only.
>>>>>>> core

## Key elements
- `// requires-module: account`: header marker saying the spec needs the account module.
- `EMAIL`, `PASSWORD`, `RESET_PASSWORD`: the fake provider's pre-verified address, the account's original password, and the password the reset sets.
<<<<<<< HEAD
- `PAST_SENSITIVE_MS` (1,000,000): how far to move the clock. It is past the 900 s sensitive window, and the access token lapses too, so a refresh comes first.
- `METHOD_NOTICE`: the template id `account.sign-in-method-changed`, used to find the owner notices.
- `registerAndVerify()`: signs up with a password, logs out, then opens the verify-email link as a guest and confirms it.
- `signInAndConnectProvider(password)`: logs in, opens `/en/profile`, clicks the fake provider's connect button, and expects one connected item.
- The single `it` runs these steps in order:
  1. Connect the provider and check for a "was connected" mail.
  2. Travel past the sensitive window, then click remove and confirm. The reauth dialog appears.
  3. A wrong password is rejected and the dialog stays. The right password disconnects the provider.
  4. Check for a "was removed" mail.
  5. Log out and confirm the password still signs in.
  6. Request a reset, follow the mailed link and submit a new password. The `account.reset-confirm` mail must say "No Google or GitHub sign-in is connected".
  7. Click the fake OAuth button on the login page. The URL must contain `error=account_exists`, the `#oauth-callback-page` must show, and there must be no user menu.
  8. Sign in with the new password, check the profile shows nothing connected, then reconnect the provider.

## Relationships
- `tests/support/e2e/commands.ts` provides `byTemplate`, `expectMailTemplate` and `mailedLinkUrl`. These match and read mails.
- `tests/support/e2e/security-steps.ts` provides `submitLoginForm`, `requestReset` and `submitReset`.
- `scripts/e2e/mail-message.ts` provides `mailMentions`, which checks mail body text.
- `scripts/e2e/mail-filters.ts` is not imported here.

## Notes
- The test calls `cy.skipUnlessDemo()`. The fake OAuth provider exists only in the demo, and `cy.travel` moves the demo backend's clock to lapse the fresh-login window.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. That resets state between runs.
- Other Cypress commands used (`cy.logout`, `cy.emailTo`, `cy.step`) are called without being imported in this file.
- The test is one long sequential journey, so a failure in an early step stops the later checks.
=======
- `PAST_SENSITIVE_MS` (1,000,000): a time jump past the 900 s sensitive (fresh-login) window. The access token lapses too, so a refresh happens first.
- `METHOD_NOTICE` (`account.sign-in-method-changed`): the template of the notice mailed when a sign-in method is added or removed.
- `registerAndVerify()`: signs up with email and password, logs out, opens the verify-email link from the signup mail (as a guest, like another device), and confirms.
- `signInAndConnectProvider(password)`: logs in, opens `/en/profile`, clicks the fake provider's connect button, and expects exactly one connected item.
- A single `it` runs the whole journey, split into `cy.step` stages:
  1. Connect the provider and check the "was connected" notice mail.
  2. Jump the clock past the sensitive window. Removing the provider then opens the re-auth dialog.
  3. A wrong password is refused and the dialog stays open. The right password removes the provider ("Provider disconnected.", empty state shown).
  4. Check the "was removed" notice mail.
  5. Check the password still logs in.
  6. Request a reset, follow the mailed link, and set `RESET_PASSWORD`. The `account.reset-confirm` mail must mention "No Google or GitHub sign-in is connected".
  7. The fake provider's login redirects with `error=account_exists`, lands on `#oauth-callback-page`, and creates no session.
  8. Log in with the new password and reconnect the provider from the profile.

## Relationships
- `tests/support/e2e/commands.ts`: provides `byTemplate`, `expectMailTemplate` and `mailedLinkUrl` for finding and reading mails.
- `tests/support/e2e/security-steps.ts`: provides the shared UI steps `submitLoginForm`, `requestReset` and `submitReset`.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, used to match mail bodies, such as "was connected", "was removed" and the reset-confirm text.
- `scripts/e2e/mail-filters.ts`: the spec doesn't import it directly. Based on this file alone, no interaction can be confirmed.

## Notes
- The test skips itself unless the demo is running (`cy.skipUnlessDemo()`). The fake OAuth provider exists only in the demo, and `cy.travel` moves the demo backend's clock.
- Each test starts with `cy.restore()`, which resets the state between runs.
- The spec asserts that sign-in is never linked by email match. After the provider is removed, its next sign-in is refused instead of silently reattaching to the account.
- The spec calls custom Cypress commands (`cy.restore`, `cy.logout`, `cy.emailTo`, `cy.step`, `cy.travel`, `cy.skipUnlessDemo`) that it doesn't import.
>>>>>>> core
