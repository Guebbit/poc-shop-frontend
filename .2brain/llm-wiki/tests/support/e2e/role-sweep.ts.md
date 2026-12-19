---
source: tests/support/e2e/role-sweep.ts
generated_at: 2026-12-19T12:10:49.564182+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/role-sweep.ts

## Purpose
Provides a Cypress helper that, for each staff persona, visits a module's pages and checks that the persona gets exactly the pages, admin-menu links and buttons its permission rules allow. Expected outcomes are not hand-written. They are derived from the persona's own packed CASL abilities returned by `GET /account`. The file names no domain: each module passes its own cases, so a module can be deleted without leaving a central matrix behind.

## Key elements
- `sweepRoles(label, cases, personas = SWEEP_PERSONAS)`: the main export. It declares a `describe("roles — <label>")` with one `it` per persona. Each `it` restores state, logs in with `cy.loginAsFast`, installs an API intercept, builds the persona's evaluator and walks every case.
- `SWEEP_PERSONAS`: default personas: `user`, `editor`, `moderator`, `manager`, `warehouse`, `support`, `operator`, `admin`. The `user` persona is the customer, who must be turned back.
- `RoleSweepCase`: describes one page:
  - `name`: what a failure reports.
  - `route`: a string, or a function yielding a path as a Cypress chainable.
  - `can`: an optional `[action, subject]` the page requires.
  - `menuHref`: the admin-menu link that must be present iff the page is allowed.
  - `pageRoot`: a selector that exists once the page has rendered.
  - `buttons`: optional controls to check.
- `RoleSweepButton`: a `{ selector, can }` pair for a control gated on one permission.
- `evaluatorOf(persona)` (internal): calls `cy.apiAs(persona, 'GET', '/account')`, unpacks the `abilities.tenant` and `abilities.platform` rule lists with `unpackRules` and `createMongoAbility`, and returns a `can` that is true if either scope grants the permission. This mirrors `session.can`.
- `expectAllowed` (internal):
  - visits the path;
  - asserts `pageRoot` exists and the pathname is unchanged;
  - waits with `cy.settleNetwork()`;
  - asserts that no 401/403 was collected;
  - checks the menu link is present;
  - checks the buttons.
- `expectRefused` (internal): uses `isTurnedBack(path)` and asserts the menu link is absent.
- `menuHas` and `expectButtons` (internal): `menuHas` lists the menu links only if `[data-test=admin-menu]` exists, so a persona with no menu lists none. `expectButtons` asserts each button is present iff the evaluator grants its permission.
- `walkCases` (internal): resolves each route, then calls `expectAllowed` if `can` is undefined or granted, and `expectRefused` otherwise.

## Relationships
- `tests/support/e2e/harness.ts`: supplies `skipUnlessSessionMode`, which restricts the sweep to the `jwt` session mode.
- `tests/support/e2e/steps.ts`: supplies `adminMenuLinks` and `isTurnedBack`.
- `src/modules/*/tests/e2e/roles.cy.ts` (api-keys, cart, inventory, locales, notes, observability, orders, payments, products, stats, tasks, users, webhooks): the per-module specs, which are consumers. Each calls `sweepRoles` with its own cases.
- `../scenario-description` supplies the `E2ERole` type.

## Notes
- Only the jwt leg runs, because the pages and the API doors they call don't depend on how the session is kept.
- A case with no `can` is treated as a page that asks no rule, so every persona, the customer included, must load it with no 401/403.
- The 401/403 check comes from one intercept on `${apiUrl}/**`. It only listens and lets every request continue. The `refusals` array is cleared before each allowed visit.
- Only `session.can`-gated buttons belong here. `actions.*`-gated buttons are left to journey specs.
- A route `meta.can` that disagrees with the API door the page calls is the defect this sweep is meant to catch.
