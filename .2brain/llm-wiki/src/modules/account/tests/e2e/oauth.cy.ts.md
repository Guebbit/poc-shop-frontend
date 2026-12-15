---
source: src/modules/account/tests/e2e/oauth.cy.ts
source_sha256: 94fd55cbc14b78b4040be2f4ad8962b20f999bf56fffc36ba4e1fcc532a2224b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:21:20.545196+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/oauth.cy.ts

## Purpose

Cypress end-to-end tests for the OAuth login buttons, run against the backend's `fake` provider (real Google/GitHub can't be used in CI). The `fake` provider skips the consent screen but still round-trips the real `state` cookie, so a button click exercises the full redirect chain: backend start route → backend callback → cookies set → frontend `/oauth/callback`. These tests are demo-only, because `fake` is registered only by the backend's development doubles.

## Key elements

- `signUpUnverified(password)`: helper that signs up `oauth.demo@example.com` with the given password through `/en/signup`, confirms the home page loads, then calls `cy.logout()`. This leaves an account whose email is unproven, which models a squatter registering an address first.
- `describe('Social login (OAuth)')`: the test suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. Every test begins with `cy.skipUnlessDemo()`.
- Test: a new visitor signs in via `[data-test=oauth-fake]`, lands home, and the profile shows the email with no `verify-banner`. The provider identity is pre-verified.
- Test: `?continue=` is honoured after sign-in, including its query (`/en/profile?y=1`).
- Test: a provider sign-in is refused with `error=account_unverified` when the existing password account never proved its email. The callback page renders, nothing is linked, and the squatter's password still logs in with the verify banner showing.
- Test: once the email is verified, a provider sign-in does not link by email match and fails with `error=account_exists`. The owner then logs in with the password and connects the provider from the profile (`connected-connect-fake`). Afterwards both the provider and the password sign in to the same account.
- Test: if the account has email 2FA armed, a linked provider login lands on `/login/2fa` (`#two-factor-challenge-page`) instead of creating a session. Entering the mailed code completes the login.

## Relationships

This file has no dependency-graph neighbors and imports nothing. It is self-contained and exercises the running app through the browser. It depends on frontend page IDs and `data-test` attributes and on backend OAuth behavior (a comment references `loginOrCreateFromOAuth`).

## Notes

- Tests are order-independent because `beforeEach` restores state. They all share the fixed email `oauth.demo@example.com`.
- The file calls Cypress custom commands (`cy.restore`, `cy.logout`, `cy.skipUnlessDemo`, `cy.emailTo`, `cy.enrollEmailTwoFactor`, `cy.typeMailedTwoFactorCode`) that are not defined here.
- Comments tie the tests to specific security rules: pre-account-takeover protection, no automatic account linking on a sign-in (cited as NIST SP 800-63C-4 3.8.1), and a 2FA factor that applies to provider logins too (labelled "1b").
- The unverified-account test expects a distinct `account_unverified` error code. Its comment says the remedy there is a password reset, not "verify with the provider".
- In the linking test, the verification link is opened as a guest, which simulates opening a mail link on another device.
