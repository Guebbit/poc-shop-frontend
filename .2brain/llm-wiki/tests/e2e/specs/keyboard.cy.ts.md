---
source: tests/e2e/specs/keyboard.cy.ts
source_sha256: e2d9c920d15524665f82d6c5264bbb1283150b07719f74ce2bd2547d7d20a1c2
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T14:22:17.028414+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/keyboard.cy.ts

## Purpose
Cypress end-to-end spec for the keyboard contract of the app shell: the behaviours an axe accessibility sweep cannot check because they require real keystrokes. It covers skip link order, focus after navigation, drawer and dialog focus handling, and menu open/close keys. It guards implementations that a later edit could quietly undo. It runs under the demo profile like the other specs in `ci.yml`.

## Key elements
- `SHOWN_TOOLTIP`: selector for the visible Vuetify tooltip, matched by its active overlay class. Tooltip content is `pointer-events: none`, so Cypress would treat it as hidden.
- `describe('keyboard')`: the suite. Each test is preceded by a `beforeEach` that runs `cy.visit('/en')` and `cy.restore()`.
- Skip link test:
  - The first focusable element in the DOM must be `[data-test=skip-link]`.
  - Pressing Enter on it moves focus to the element with `data-main-content`.
- Page-change test:
  - Clicking the footer terms link moves focus to the main region.
  - The tab title becomes `Terms of service — …`.
  - `[data-test=route-announcer]` reads "Terms of service".
  - Back and forward navigation re-announces the page, because the region is cleared before it is set.
- Drawer test, at the `phone` viewport:
  - Opening `#app-drawer` via `[aria-controls=app-drawer]` focuses its first entry and sets `aria-expanded`.
  - Escape closes the drawer and returns focus to the hamburger.
- First bar entry test:
  - Two Tabs from the skip link reach the first `nav a`.
  - That link has no `aria-label` and non-empty visible text, and no tooltip is shown.
- Admin menu and language switcher tests:
  - Focus the trigger, check `aria-haspopup=menu`, and press ArrowDown to set `aria-expanded=true` and show `[role=menu] [role=menuitem]`.
  - Escape sets `aria-expanded=false` and keeps focus on the trigger.
  - The admin test first runs `cy.loginAs('admin')` and `cy.freezeAnimations()`, and waits for focus to enter the menu before pressing Escape.
- Confirmation dialog test:
  - Logs in as admin and clicks the first `[data-test=row-delete]` on `/en/users`.
  - Four Tab presses must keep focus inside `.v-overlay--active`.
  - Escape dismisses the dialog (`[data-test=app-dialog-message]` disappears) as a decline, and the row list remains.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts`, used once with `'phone'` in the drawer test so the hamburger and drawer are present.

## Notes
- It uses `cy.realPress()` rather than `.type('{tab}')` because dispatched events do not move focus. `realPress` sends keys through the Chrome DevTools Protocol (via `cypress-real-events`), so the spec works only in Chromium-family browsers.
- The skip-link "first Tab stop" is asserted from DOM order, not by pressing Tab after `cy.visit`. The first real Tab would land on the runner's iframe boundary.
- The assertions wait on end states, such as focus entering the menu, instead of racing Vuetify's asynchronous focus moves and transitions.
- The dialog test uses the users list because it always seeds more than one row. The webhooks list can be empty.
