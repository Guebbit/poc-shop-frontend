---
source: tests/e2e/specs/journeys/ac6-give-me-my-data.cy.ts
source_sha256: e24b5d091d08486cf9343e495352e3693f2f3ff8c533e2494f660dc911eedfca
context_sha256: 8ba23dd429325593a017e8ffa006cf8ea6da0275fbdb88fd580a2e79738ea016
generated_at: 2026-12-14T13:48:15.846219+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac6-give-me-my-data.cy.ts

## Purpose
Cypress end-to-end journey for acceptance criterion AC6, "Give me my data". It checks the GDPR account export. The customer requests it from the profile, follows the mailed link, and downloads a JSON file. The file must hold their own profile, sessions and sign-in methods, and must hold no secrets and nothing belonging to other users. The address book and orders are the shop's half of the export, covered separately as AC6b. The file starts with `// requires-module: account`.

## Key elements
- **`HOUR_MS` / `DAY_MS`**: time constants used to advance the clock.
- **`SECRET_KEY`**: regex `/password|token|secret|hash/i`. No key in the export may match it.
- **`SIGNED_TOKEN`**: regex for a signed-token shape (`eyJ` followed by three base64url parts). It must not appear anywhere in the serialized export.
- **`ExportData`**: interface for the download body: `exportedAt`, `profile {id, email}`, `sessions`, and `signInMethods {providers, twoFactor}`.
- **`keysOf(value)`**: recursively collects every key name in a JSON value.
- **Test 1, the export file**:
  - It requests the export from the profile, expects a 202, and sees the "requested" state.
  - It reads the mailed link, checks the template `account.export-ready`, visits the link and clicks download.
  - It checks that the served file name matches a dated `.json` pattern with an `account-export-` prefix.
  - It reads the file from `downloadsFolder` and deep-compares it with the API response body.
  - It checks the profile id and email, at least one session, and that `signInMethods` has exactly the keys `providers` and `twoFactor`.
  - It checks that no key matches `SECRET_KEY`, that no signed token appears, and that the admin, editor and moderator emails are absent.
  - After a reload the profile shows the "ready" state. Asking again returns 202, and the first link still downloads with a 200.
- **Test 2, expiry (demo backend only)**:
  - The customer requests an export and keeps the first link.
  - `cy.travel(7 * DAY_MS + HOUR_MS)` advances the clock, and `cy.runJob('reap-account-exports')` sweeps the kept file.
  - After logging out and back in, the old link shows `account-export-none` with the "kept for a few days" text and a disabled download button.
  - A new request, followed by the same link, downloads with a 200.

## Relationships
- **`tests/support/e2e/commands.ts`**: supplies `exportLinkOf` and `expectMailTemplate`, imported here. The file also calls custom `cy.*` commands that are presumably defined there or in nearby support code, such as `restore`, `loginAs`, `accountOf`, `accountInRole`, `emailTo`, `skipUnlessMailbox`, `skipUnlessDemo`, `travel`, `runJob`, `logout` and `step`.
- **`tests/support/e2e/steps.ts`**: supplies `servedFileName`, which parses the `content-disposition` header into the file name.
- **`tests/cross-cutting/module-map.spec.ts`**: no interaction is visible in this file. The `requires-module: account` header is probably the kind of marker that spec reads.

## Notes
- Test 1 requires the mail outbox (`skipUnlessMailbox`). Test 2 also requires the demo backend (`skipUnlessDemo`).
- It calls `cy.emailTo(email)` without a template filter, because a live mail sink cannot say which template a mail came from. `expectMailTemplate` checks the template wherever the outbox can name it.
- The re-request mail carries the same link as the first, because an account has only one export. The page behind the link, not a new URL, shows that the new export exists.
- The download is verified from disk and not only from the response, so the test covers what the person actually receives.
