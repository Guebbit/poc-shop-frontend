---
source: src/modules/addresses/tests/e2e/addresses.visual.cy.ts
source_sha256: 654850d430411fc0201bb40046913c0f5f56b47b7b06b366dee0c636e4a5152d
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T10:40:58.497816+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/e2e/addresses.visual.cy.ts

## Purpose
Declares the visual-regression screen list for the addresses module. It names a single screen to snapshot, and the shared sweep helper does the actual work. Baseline images are stored in `__snapshots__/` next to this file, so they are removed along with the module.

## Key elements
- `sweepVisual(...)` call (the file's only code): registers the suite `'addresses — signed in'` and runs it as the `'user'` role (the last argument).
- Screen `'profile, add-address dialog'`:
  - Visits `/en/profile` and waits for `#profile-page`.
  - Runs at the `phone` viewport only.
  - Its `prepare` hook clicks `[data-test=address-add]`, then asserts `[data-test=address-dialog]` is visible before the snapshot is taken.
  - A code comment labels it as part of the "fullscreen-dialog family".

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`. That file holds the sweep mechanism, and this file only supplies the suite name, the screen definitions and the auth role.

## Notes
- This suite is not part of `npm run complete`. Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.
- The screen's selectors (`#profile-page`, `data-test` attributes) must match the profile page markup, or the sweep will fail.
