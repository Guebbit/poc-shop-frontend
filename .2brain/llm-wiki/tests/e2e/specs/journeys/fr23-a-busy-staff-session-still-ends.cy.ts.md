---
source: tests/e2e/specs/journeys/fr23-a-busy-staff-session-still-ends.cy.ts
source_sha256: 6c127b0bac1fc70ad127386cc2e6f0d93213aabbc96215bd33bcb5e190e55ee5
context_sha256: f9127fb138172b88ea77ad7667a7dfc1b89a116dfc4369350cf74fe55b8a9a69
generated_at: 2026-12-14T14:05:42.384784+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr23-a-busy-staff-session-still-ends.cy.ts

## Purpose
Cypress end-to-end journey for requirement FR23. It checks that a staff (editor) session ends 24 hours after sign-in even if the editor is continuously active, so the idle timeout never fires. It also checks that a shopper session has no such cap and survives past the same day. The file needs the `account` and `products` modules (`// requires-module: account, products`).

## Key elements
- `MINUTE_MS`: one minute in milliseconds.
- `HOP_MINUTES = 25`: the interval between the busy editor's moves. It is under the 30-minute idle limit and under the 27-minute point at which the page's "still there?" dialog opens.
- `HOPS_INSIDE_THE_CAP = 57`: the number of hops that keep the editor busy up to 23 h 45 min after sign-in, inside the 24-hour cap.
- `IDLE_CODE = 'SESSION_IDLE'`: the error code the idle rule returns. The test asserts it never appears.
- `signInRemembering(role)`: signs in a seeded `editor` or `user` through the `/en/login` form with "remember me" ticked. If the account has a `totpSecret`, it answers the authenticator challenge with `answerChallengePage`.
- `stayBusy(editPath)`: counts as the editor acting without reloading. It navigates to `/en/products` through the nav, goes back with `cy.go('back')`, then waits for the price field to be non-empty. That wait confirms the authenticated read happened.
- Test 1, "ends the editor 24 hours after sign-in however busy, and remembers the page":
  - It resolves the `product.inStock` subject and signs in as the editor.
  - It opens the product edit page.
  - It loops 57 times, each time travelling the clocks 25 minutes and then calling `stayBusy`.
  - It travels one more hop and calls `cy.reload()`. It then expects `#login-page` and a `continue=<editPath>` query parameter.
  - An intercept on `**/account/**` collects error codes from response bodies. The test asserts they do not include `SESSION_IDLE`, so the cap ended the session and not the idle rule.
- Test 2, "does not end a shopper session after the same day": signs in as `user`, travels 25 hours, reloads, and expects the user to still be signed in (not on `/login`, no `nav-login-link`).

## Relationships
- Imports `answerChallengePage` from `tests/support/e2e/login-challenge.ts`. `signInRemembering` calls it to complete the TOTP step for staff accounts.

## Notes
- The file also relies on custom Cypress commands (`cy.accountOf`, `cy.restore`, `cy.skipUnlessDemo`, `cy.subjectId`, `cy.navigateTo`, `cy.travelEverywhere`, `cy.step`) that are defined elsewhere and not imported here.
- `travelEverywhere` moves both the browser and server clocks. The server's clock decides when the session ends.
- The test avoids repeated `cy.reload()` calls because about fifty page loads wear the browser down (renderer crashes or hangs). In-app navigation sends the same authenticated reads, and these count as user activity in both the page's idle clock and the server's. The single reload at the end is needed because the session end shows up on a page load.
- The first test uses `function () {}` instead of an arrow function so that Mocha's `this.skip()` works. Both tests call `cy.skipUnlessDemo()` first.
- The page's "still there?" prompt opens about two minutes before 29 minutes, because the page assumes the server last saw the request a minute earlier than it did.
