---
source: tests/e2e/specs/journeys/ac22-i-disconnected-the-provider.cy.ts
source_sha256: ec3319011c6e503a3da6ed7ef23422d4899f1db0b21cec0cedc1cb56d16f76e1
context_sha256: 43012dda9eb0d52ca6745e47691c2640f7da0db9c4a845ce12ae91ff5615e021
generated_at: 2026-12-19T12:03:53.651378+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac22-i-disconnected-the-provider.cy.ts

## Purpose
Cypress end-to-end journey "AC22 · I disconnected the provider". It covers an account that has both a password and a connected OAuth provider, then removes the provider. The test checks that:
- Removal asks for the password again once the fresh-login window has lapsed.
- The owner is mailed that a sign-in method was removed.
- The password still signs in.
- A reset mail says no provider is connected.
- The provider's next sign-in is refused, with no email-match linking, until the owner reconnects it from a signed-in profile.

It runs in demo mode only. The fake OAuth provider exists only there, and the test moves the demo backend's clock with `cy.travel`. The file header marks it `// requires-module: account`.

## Key elements
- `EMAIL`, `PASSWORD`, `RESET_PASSWORD`: the pre-verified fake-provider address and the two passwords used.
- `PAST_SENSITIVE_MS` (1,000,000 ms): moves the clock past the 900 s sensitive window. The access token lapses too, so a refresh happens first.
- `METHOD_NOTICE` (`account.sign-in-method-changed`): the mail template sent when a sign-in method is added or removed.
- `registerAndVerify()`: signs up with a password, logs out, then opens the verify-email link from the signup mail (fetched via `cy.emailTo`). This simulates a guest tab on another device.
- `signInAndConnectProvider(password)`: logs in, opens `/en/profile`, clicks the connect-fake button and expects one connected item.
- The single `it` runs `cy.skipUnlessDemo()`, then these steps, each labelled with `cy.step`:
  1. Connect the provider and check the "was connected" notice.
  2. Travel past the sensitive window, remove the provider, and hit the reauth dialog.
  3. Enter a wrong password (refused, provider stays), then the right one ("Provider disconnected.").
  4. Check the "was removed" notice.
  5. Check that the password still logs in.
  6. Run a reset. The `account.reset-confirm` mail must mention "No Google or GitHub sign-in is connected".
  7. Click the fake provider on the login page. The URL must include `error=account_exists`, the `#oauth-callback-page` must show, and there must be no user menu.
  8. Log in with the new password, confirm nothing is connected, then reconnect.
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.

## Relationships
- `tests/support/e2e/commands.ts`: provides `byTemplate` (mail matcher), `expectMailTemplate` and `mailedLinkUrl` (extracts the link from a mail). The custom `cy.*` commands used here (`emailTo`, `restore`, `logout`, `travel`, `step`, `skipUnlessDemo`) are not imported and presumably come from the same support layer.
- `tests/support/e2e/security-steps.ts`: provides the shared flows `submitLoginForm`, `requestReset` and `submitReset`.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which checks mail body text, for example "was connected", "was removed" and the reset-confirm sentence.
- `scripts/e2e/mail-filters.ts`: not imported directly. Any link is indirect, probably via the mail helpers.

## Notes
- The test is one long sequential `it`, so a failure in an early step stops all later steps.
- Mail assertions combine a template filter with a body-text check (`byTemplate(...)(mail) && mailMentions(...)`). This tells the "connected" and "removed" notices apart, since both use `METHOD_NOTICE`.
- Refusal of the provider is asserted through the `error=account_exists` URL and the absence of `[data-test=user-menu]`.
