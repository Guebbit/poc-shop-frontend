---
source: src/modules/observability/tests/e2e/admin.visual.cy.ts
source_sha256: 2abe62ec1c0695802db033182a5c2a20ab79f0db0313d4d9cb4bd31372b0ff1d
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T11:47:24.169226+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/e2e/admin.visual.cy.ts

## Purpose
Cypress visual-regression spec for the observability module's own screen, the admin dashboard. It's the screen list for the `admin` suite. The sweep logic lives in a shared helper, and this file only declares which pages to photograph and what to mask. Baselines are stored in `__snapshots__/` next to the file, so deleting the module also deletes its PNGs.

## Key elements
- `sweepVisual('admin', [...], 'admin')` is the only call. It registers the suite named `admin`, with one screen entry and a trailing `'admin'` argument. The file doesn't say what that argument means.
- Screen entry `admin-dashboard`:
  - `route: '/en/admin'`
  - `readySelector: '#admin-page'`, the element that marks the page as loaded.
  - `redact`: selectors masked because their values change on every run:
    - the clock, via `span.text-sm.opacity-muted`
    - the large figures in KPI cards 5 and up (`.v-card:nth-child(n+5)`)
    - the `dd` values for outbox pending, outbox dead, database queries, database errors and requests in flight
  - `redactIfPresent`: `[data-test=job-row] dd`. A fresh demo has no job runs, so these rows may not exist.
- Status cards 1-4 are deliberately left unmasked and stay photographed.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`, which does the capture and comparison. This file supplies only the data.

## Notes
- It isn't part of `npm run complete`. Run it with `npm run test:e2e:visual`.
- Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image. Re-recording blindly makes the suite worthless.
- If the dashboard markup changes (card order, `data-test` attributes, the `text-2xl` class), the selectors are likely to need updating. The `nth-child(n+5)` and `p[class*="text-2xl"]` selectors depend on the current layout.
