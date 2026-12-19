---
source: tests/support/e2e/scenario.ts
source_sha256: 5120ff446ee1e5cf11843dbbad6443d0215dcf682387869a961cf9aa7e3366d9
context_sha256: 66710de33b46701d5c2b3c06744a5ae79f9ef6818604ed36d39553617f881685
generated_at: 2026-12-19T12:11:04.729947+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/scenario.ts

## Purpose
Gives Cypress specs a way to look up what the running backend says it seeded. That means the login accounts and a named row id for each guarantee, such as `order.paid` or `product.rich`. Specs ask for names instead of hard-coding ids or passwords, because ids are backend-private and passwords can be overridden per deployment. The file also registers the `subjectId` and `accountOf` Cypress commands.

## Key elements
- `loadScenario()` re-fetches the `ScenarioDescription` and stores it on `globalThis.e2eScenario`. It runs once per spec file from the `before` hook. Its comments say it is also called again whenever a spec restores a different scenario.
- `fetchScenario()` (internal) picks the source by profile:
  - **Live profile:** the `readScenarioFile` Cypress task, which reads the file `LIVE_RESET_COMMAND` wrote. If that file is absent, it falls back to an empty description.
  - **Demo profile:** `GET {apiUrl}/__test/scenario`.
- `currentScenario()` (internal) returns `globalThis.e2eScenario`, or the empty `NOTHING_DESCRIBED` value.
- `seedAccount(role)` is a synchronous lookup of a `ScenarioAccount` by `E2ERole`. If the role is missing, it throws an error listing the roles the backend does describe. Under the live profile it also hints at setting `LIVE_RESET_COMMAND`.
- `cy.subjectId(name)` yields the row id published under `name`. If the name is missing, it throws and lists the names the backend offers, along with the scenario name.
- `cy.accountOf(role)` is the command form of `seedAccount`. It reads the account when the command runs, which is after the test's reset.
- `declare global` adds `var e2eScenario` and the two `Chainable` methods to Cypress's types.
- `before(() => loadScenario())` loads the description ahead of each spec file.

## Relationships
- Imports the types `E2ERole`, `ScenarioAccount` and `ScenarioDescription` from `tests/support/scenario-description.ts`, which holds the shared contract.
- Sits beside `commands.ts`, `e2e.ts` and `fixtures.ts` in `tests/support/e2e/`. Its comments say the support file is bundled separately from each spec.
- The account specs (`a11y`, `keyboard`, `password-reset`, `profile`, `two-factor`), `consultations.cy.ts`, `order-reference-search.cy.ts`, and `commerce`, `journey` and `locale` under `tests/e2e/specs/` are listed as neighbors. They use the commands or `seedAccount` to get logins and row ids.

## Notes
- Specs should use `cy.accountOf` and `cy.subjectId`, and should not import this file. Importing it would register the commands a second time.
- The description is kept on `globalThis` instead of a module variable. Cypress bundles the support file and each spec separately, so a module variable would exist once per bundle and a restore would refresh only one copy.
- `seedAccount` is synchronous on purpose, because many specs call it inline while typing into login forms. This is why the description is loaded up front.
- `subjectId` is a command because subjects change after `cy.restore('blank')` mid-spec, while accounts do not. A mistyped name fails at runtime, not at `tsc`.
- The live profile has no description until a reset has written one. A checkout that never resets therefore describes nothing.
