---
source: tests/support/e2e/role-sweep.ts
source_sha256: 28f70b5b7d27ce2cc914a3f5311df2b00b6a6667b71705dd4de02b48e128e2a6
context_sha256: 869e7d765dc67c7d9457393e59e6da95910f883f19dd111a91d1fd49390a7c70
generated_at: 2026-12-14T14:28:29.295039+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/role-sweep.ts

## Purpose
Cypress helper that sweeps a module's pages once per staff persona and checks that each role gets exactly the page, menu link and buttons its permission rules allow. Expected outcomes are derived from the persona's own rules (fetched from `GET /account`), not hand-written. Each module supplies its own cases, so the helper names no domain and a module can be deleted without leaving a stale central matrix.

## Key elements
- `sweepRoles(label, cases, personas?)`: declares a `describe` with one `it` per persona. Each `it` restores state, signs in with `cy.loginAsFast`, installs an intercept on the API origin that records 401/403 statuses, fetches the persona's evaluator, then walks every case.
- `RoleSweepCase`: describes one page with these fields:
  - `name` and `route`: `route` is a string path (locale prefix included) or a function returning a chainable path.
  - `can`: optional `[action, subject]`. When absent, every persona, including the customer, must load the page.
  - `menuHref`: optional admin-menu link that must be present only if the page is allowed.
  - `pageRoot`: a selector that exists once the page has rendered.
  - `buttons`: optional list of `RoleSweepButton`.
- `RoleSweepButton`: a `selector` plus the `can` pair that gates the control's presence.
- `SWEEP_PERSONAS`: default persona list: `user`, `editor`, `moderator`, `manager`, `warehouse`, `support`, `operator`, `admin`.
- `evaluatorOf` (internal): calls `cy.apiAs(persona, 'GET', '/account')`, unpacks the `abilities.tenant` and `abilities.platform` rule lists with CASL into two abilities, and answers `can` as true if either scope grants it. This mirrors `session.can`.
- `expectAllowed` (internal): visits the page and checks that `pageRoot` exists and the pathname is unchanged. It then calls `cy.settleNetwork()` and asserts that no 401/403 was collected. Finally it checks the menu link is present and that buttons match the persona's permissions.
- `expectRefused` (internal): uses `isTurnedBack(path)` and asserts the menu link is absent.
- `menuHas` and `expectButtons` (internal): check menu-link presence and button presence against the evaluator.

## Relationships
- `harness.ts`: provides `skipUnlessSessionMode`, which restricts the sweep to the `jwt` session mode.
- `./steps` (not in the neighbor list): provides `adminMenuLinks` and `isTurnedBack`.
- `../scenario-description`: provides the `E2ERole` type.
- The per-module `roles.cy.ts` specs (api-keys, cart, inventory, locales, notes, observability, orders, payments, products, stats, tasks, users, webhooks) call `sweepRoles` with their own cases.
- `docs/reference/tests-e2e.md` documents the e2e test support.

## Notes
- Only the jwt leg runs, because the pages and the doors they call do not depend on how the session is kept.
- Only `session.can`-gated buttons are checked. Buttons gated by `actions.*` are left to journey specs.
- The 401/403 check catches a route `meta.can` that disagrees with the API door its page calls.
- The intercept only listens, and every request continues.
- The collector array is reset at the start of each allowed page visit.
- The menu-link check treats a persona with no `[data-test=admin-menu]` (the customer) as having no links.
