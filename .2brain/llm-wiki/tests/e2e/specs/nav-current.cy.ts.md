---
source: tests/e2e/specs/nav-current.cy.ts
source_sha256: 691f00265bee09a36d2cd0544556a85154566f2f9e9cc8f4dec63ba0fffc8dfb
context_sha256: 69d719a4084c9d96dae574ec0da73f3d5e619960f4af08226b5b62f4594273fc
generated_at: 2026-12-14T14:22:56.194860+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/nav-current.cy.ts

## Purpose
Cypress end-to-end spec checking that the main navigation bar marks exactly one entry as the current page (`aria-current="page"`) on every route it lists. Vuetify sets that attribute on a `v-btn` with `to` and matches by path prefix unless `exact` is set. Two entries with nested paths would therefore both claim it, and an entry rebuilt as a plain element would claim nothing. The spec runs for a guest and for staff (who see the most entries) at the desktop viewport, where the bar shows its links.

## Key elements
- `NAV_LINKS` — selector `nav[data-tour="nav-main"] a[href]` for the desktop bar's links.
- `eachEntryIsTheOnlyCurrent()` — visits `/en` and collects the `href` of every link in the bar. It requires at least one link. For each `href` it visits that route and asserts that exactly one link has `aria-current="page"` and that its `href` matches the visited route.
- `describe('navigation: the current page')` — runs `applyViewport('desktop')` in `beforeEach` and contains two tests:
  - Guest: runs the check without logging in.
  - Staff: logs in as `admin` with `cy.loginAsFast`, then runs the check.

## Relationships
- Imports `applyViewport` from `tests/support/e2e/apply-viewport.ts` and calls it with `'desktop'` before each test, so the nav links are rendered.

## Notes
- Link list is read from `/en`, so the route set is whatever the bar renders there for the current user. Staff therefore get a larger set than guests.
- The assertion compares the current link's `href` attribute to the visited `href`, so it also catches the wrong entry being marked current.
