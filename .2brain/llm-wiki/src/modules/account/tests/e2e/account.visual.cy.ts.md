---
source: src/modules/account/tests/e2e/account.visual.cy.ts
source_sha256: afa814858f5eae1c00504316ecd8c714329a32cbca781fd870c12be8c84811ab
context_sha256: a554abe3ee70a2d6b877d571a129ef25fc6aaedfb6eb49e78f9b2fdedcad5b81
generated_at: 2026-12-14T10:20:36.375491+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/e2e/account.visual.cy.ts

## Purpose
Declares which account-module screens are snapshotted by the visual-regression sweep. The sweep mechanism lives in `tests/support/e2e/visual-sweep.ts`; this file only lists screens, routes, ready selectors, viewports, and elements to redact. Baselines are stored in `__snapshots__/` beside the file. It is not part of `npm run complete`. Run it with `npm run test:e2e:visual`. Re-record with `npm run test:e2e:visual:update`, and only after inspecting the diff image.

## Key elements
- `sweepVisual('account', [...])`: signed-out `login` screen (`/en/login`, ready on `#login-page`) at `desktop` and `phone` viewports.
- `PROFILE_REDACT`: selector list (`[data-test=profile-about] dd`) masking the about card's dates. They are stamped at seed time, and the clock freeze covers only the browser.
- `PROFILE_REDACT_IF_PRESENT`: `[data-test=consultation-row]`. These rows exist only after staff has read the profile, so they may be absent.
- `sweepVisual('account — signed in', [...], 'user')`: sweeps as the `user` role with two cases.
  - `profile, 2FA panel off`: plain `/en/profile` (ready on `#profile-page`) with the redaction lists applied.
  - `profile, 2FA backup codes`: a `prepare` hook runs a real email 2FA enrollment through the UI. It also redacts the randomly generated `[data-test=backup-codes-list] li` entries.
- `sweepVisual('account — 2FA login challenge', [...])`: signed-out sweep. Its `prepare` enrolls email 2FA, logs out, and submits the login form to reach `#two-factor-challenge-page`.

## Relationships
- `tests/support/e2e/visual-sweep.ts`: provides `sweepVisual`, which consumes the case objects (`name`, `route`, `readySelector`, `viewports`, `prepare`, `redact`, `redactIfPresent`) and the optional role argument.
- `tests/support/e2e/scenario.ts`: provides `seedAccount`, used to get the seeded `user` account's email and password inside `prepare` hooks.
- Custom Cypress commands are used in `prepare`: `skipUnlessMailbox`, `typeMailedTwoFactorCode`, `loginAs`, `enrollEmailTwoFactor`, `logout`. They are defined elsewhere.

## Notes
- The 2FA cases call `cy.skipUnlessMailbox()` and are skipped when no mailbox is available.
- The 2FA challenge is claim-check state held in the Pinia store's memory. `cy.visit` alone cannot reach it, which is why `prepare` drives the real flow.
- Backup codes are random on every enrollment, so the snapshot pins layout, not content.
