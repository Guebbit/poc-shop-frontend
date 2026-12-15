---
source: src/modules/shop/tests/e2e/shell.visual.cy.ts
source_sha256: 1495cb61558e4afd7ba6c0d5a5ee6eaa12349b15245e28122865cd7312d26f6a
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T12:44:47.358957+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/e2e/shell.visual.cy.ts

## Purpose
Cypress visual-regression spec for the shop module's shell: the landing page, prose pages, and shell screens (mobile drawer, not-found) rendered with the shop's content. Baselines are stored in `__snapshots__/` next to the file, so removing the shop module removes its baselines. It is deliberately outside `npm run complete`. The file's header points to `tests/support/e2e/visual-sweep.ts` for why a pixel diff is a report, not a gate.

## Key elements
- **`sweepVisual('the shell', [...])`** is the main sweep. Its cases are:
  - `home` (`/en`) at desktop, phone and tablet, ready on `#home-page [data-test=shop-landing]`.
  - `home` at phone with `theme: 'dark'`.
  - `drawer` at phone only, because the drawer exists only below `lg`. Its `prepare` hook clicks `[aria-controls=app-drawer]`, waits for `#app-drawer` to be visible, then waits for `.v-navigation-drawer__scrim` to reach opacity `0.2`.
  - Three tuple-form entries, `[name, route, readySelector]`: `about` (`/en/about`, `#static-page-about`), `faq` (`/en/faq`, `#static-page-faq`) and `not-found` (`/en/this-route-does-not-exist`, `#error-page`).
- **`sweepVisual('the shell, staff drawer', [...], 'admin')`** has one phone case, `drawer, every section`. It opens the drawer the same way, then also waits for `[data-test=drawer-section-admin]`. It uses the `'admin'` third argument and shows the longest drawer, with the staff sections on top of the shopper's.
- **`describe('visual run determinism')`** is a sentinel test. It visits `/en/faq` and asserts that the page scrolls. It also asserts that `documentElement.clientWidth` equals `Cypress.config('viewportWidth')`, which shows that scrollbars are hidden.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`. That helper takes the case definitions (name, route, `readySelector`, `viewports`, optional `theme` and `prepare`) and runs the snapshot comparison. This file only supplies the shop-specific cases. The header also refers to `visual-sweep.ts` for the reason a pixel diff is a report and not a gate.

## Notes
- The scrim-opacity wait exists because the drawer is already visible while it slides in. The scrim fades in afterward, and a shot taken too early has none.
- The sentinel depends on `ELECTRON_EXTRA_LAUNCH_ARGS=--hide-scrollbars`, set in the two visual scripts. Without it, a 375 px phone shot would be laid out under a 15 px scrollbar, a layout no phone shows.
- The scrim wait is written out twice, once in each `prepare` hook, and is not shared.
