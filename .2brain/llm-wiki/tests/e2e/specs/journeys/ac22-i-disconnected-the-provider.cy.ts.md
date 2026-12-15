---
source: tests/e2e/specs/journeys/ac22-i-disconnected-the-provider.cy.ts
source_sha256: ec3319011c6e503a3da6ed7ef23422d4899f1db0b21cec0cedc1cb56d16f76e1
context_sha256: 43012dda9eb0d52ca6745e47691c2640f7da0db9c4a845ce12ae91ff5615e021
generated_at: 2026-12-14T13:46:34.595965+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac22-i-disconnected-the-provider.cy.ts

## Purpose
Cypress end-to-end journey "AC22 · I disconnected the provider". It checks that an account with both a password and a connected OAuth provider can remove the provider. The removal asks for the password again once the fresh-login window has lapsed. The owner is mailed about the change. The password keeps working. A reset mail says no provider is connected. The provider's own sign-in is then refused until the owner reconnects it from a signed-in profile. The spec runs against the demo build only.

## Key elements
- `// requires-module: account`: header marker saying the spec needs the account module.
- `EMAIL`, `PASSWORD`, `RESET_PASSWORD`: the fake provider's pre-verified address, the account's original password, and the password the reset sets.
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
