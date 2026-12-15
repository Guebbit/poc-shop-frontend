---
source: tests/e2e/specs/resilience.cy.ts
source_sha256: b48aa931056542905e1cec45238b6763349919089a4465c3d9c7e2f0bcd0bbc3
context_sha256: b16aed7059b08b112c54efd3bf21ba0f56b1376d27ca88139961362ec28725fa
generated_at: 2026-12-14T14:23:08.762429+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/resilience.cy.ts

## Purpose
Cypress spec holding the shell-generic resilience checks: every core route must render its page, log nothing unexpected, and not scroll sideways. Unlike the other specs, it asserts no specific counts, titles or prices. This catches failures that value-based assertions miss, such as broken images, logged TypeErrors, or tables that overflow the viewport. It deliberately uses no randomised data, because a console spy and `document.body.scrollWidth` work against any dataset, and generated data would only make failures hard to reproduce.

## Key elements
- `describe('Resilience')`: top-level suite. Its `beforeEach` runs `cy.visit('/en')` and then `cy.restore()`, which resets the demo backend with a plain request. The visit comes first so each case starts from a rendered app.
- `describe('every route renders, quietly, inside the viewport')`: contains four cases, grouped by access level. Each case calls `assertRouteIsHealthy(path, pageSelector)`.
  - **Public:** `/en` (`#home-page`) and `/en/notes/published/65e1a0000000000000000e04` (`#note-published-page`).
  - **Guest-only:** `/en/login` (`#login-page`) and `/en/signup` (`#signup-page`).
  - **Authenticated:** after `cy.loginAs('editor')`, `/en/profile` (`#profile-page`) and `/en/notes` (`#notes-list-page`).
  - **Admin-only:** after `cy.loginAs('admin')`, `/en/admin` (`#admin-page`) and `/en/users` (`#users-list-page`).

## Relationships
- Imports `assertRouteIsHealthy` from `tests/support/e2e/resilience.ts`. That helper does the per-route work. The spec gives it the route and the page-root selector.

## Notes
- The header comment `requires-module: none` means the spec depends on no optional module, so it runs without the shop present.
- The routes are a hand-written list, not discovered from the router. Parameterised routes such as `products/:id/edit` and `error/:status/:message` are left out because they need parameters and fixtures. The list is the set reachable by clicking.
- The published-note ID comes from the paired backend's demo scenario (`adminPublished` in its notes scenario). The test breaks if that seed changes.
- `cy.restore()` and `cy.loginAs(role)` are custom Cypress commands used by the spec but defined elsewhere.
- Uncaught application exceptions already fail Cypress tests by default, so this spec doesn't need to check for them. The helper covers the quieter failures: caught-and-logged errors and layout overflow.
- Per the file's comments, `cart`, `orders`, `products`, `inventory` and `tasks` each have their own module-level resilience spec. Those cover the same assertions plus dataset-specific cases.
