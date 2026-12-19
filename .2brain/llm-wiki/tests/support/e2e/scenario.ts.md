---
source: tests/support/e2e/scenario.ts
<<<<<<< HEAD
source_sha256: c4f01137a34dbcd3861d9d2c7e7b97bdc5dbd4e53ed7baa33d100c44e31e75ea
context_sha256: 66710de33b46701d5c2b3c06744a5ae79f9ef6818604ed36d39553617f881685
generated_at: 2026-12-14T14:28:45.153114+00:00
=======
generated_at: 2026-12-19T06:30:43.022895+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/scenario.ts

## Purpose
<<<<<<< HEAD
Cypress support module that loads the backend's self-description (seeded account logins and named row ids) and exposes it to specs. Specs run against whichever backend the profile supplies, and ids are that backend's private choice. Specs therefore ask for rows by guarantee name (e.g. `order.paid`, `product.rich`) rather than hard-coding ids or passwords.

## Key elements
- `current` (module-private): the cached `ScenarioDescription`, initialised to an empty "nothing described" value. It is held in a variable because `seedAccount()` is called synchronously and Cypress can't fetch synchronously.
- `fetchScenario()` (private): picks the source by the `liveProfile` env.
  - Live profile: the `readScenarioFile` task, which reads the file `LIVE_RESET_COMMAND` wrote. A missing file is treated as "nothing described" rather than an error.
  - Demo profile: `GET {apiUrl}/__test/scenario`.
- `loadScenario()` (exported): fetches the description and stores it in `current`. It runs once per spec file in the `before` hook, and a restore (the `restore` command) re-reads it after a reset.
- `seedAccount(role)` (exported): synchronous lookup of a `ScenarioAccount` by `E2ERole`. It throws an error listing the described accounts if the role is missing. It also hints to set `LIVE_RESET_COMMAND` under the live profile.
- `subjectId(name)` (custom Cypress command): yields the row id published under `name`. It throws an error listing the offered names if there is no such row. It is a command rather than a function because subjects change on a `blank` restore mid-spec. It is named `subjectId` because `subject` is reserved by Cypress.
- `accountOf(role)` (custom Cypress command): yields `seedAccount(role)` at command run time, after the test's reset.
- `declare global` block: adds the two commands to Cypress's `Chainable` type.
- `before()` hook: calls `loadScenario()` once per spec file.

## Relationships
- **`tests/support/scenario-description.ts`**: supplies the `E2ERole`, `ScenarioAccount` and `ScenarioDescription` types (type-only import). It defines the contract this file consumes.
- **`tests/support/e2e/commands.ts`**: the restore command's refresh of the description goes through `loadScenario()`. `commands.ts` also uses the same module-level-cache pattern for `__APP_CONFIG`.
- **`tests/support/e2e/e2e.ts`** (support entry) and **`tests/support/e2e/fixtures.ts`**: share the e2e support layer. Their exact wiring is not visible in this file.
- **Spec files** (the account, observability and payments e2e specs, and `tests/e2e/specs/commerce.cy.ts`, `journey.cy.ts`, `locale.cy.ts`): use the `subjectId` and `accountOf` commands to get logins and row ids.

## Notes
- Specs should not import this module. A spec that imports it gets its own copy of `current`, loaded once and never refreshed by the restore command. Importing it also re-registers `subjectId` against that stale copy. Stale copies are harmless for account logins but wrong for `order.*` ids, which are new after every live reset. Specs should use the `accountOf` command instead.
- Under the live profile, only the reset writes the description. A checkout without `LIVE_RESET_COMMAND` never has one, and lookups fail with an error saying so.
- Subject names are validated at runtime against the backend's list, not at `tsc`.
- Passwords come from the backend (they can be overridden via `NODE_SEED_*_PASSWORD`) and are not kept as literals in this repo.
=======
Gives Cypress specs access to what the running backend says it seeded: the login accounts and one row id per named guarantee (e.g. `order.paid`, `product.rich`). Specs ask for a name instead of hard-coding backend-specific ids or passwords. The description comes from one of two places. The demo profile uses `GET /__test/scenario`. The live profile uses a file written by `LIVE_RESET_COMMAND`.

## Key elements
- `loadScenario()` re-fetches the description and stores it on `globalThis.e2eScenario`. `cy.restore()` calls it, and so does the `before` hook.
- `seedAccount(role)` is a synchronous lookup of a `ScenarioAccount` by `E2ERole`. It throws an `Error` listing the available accounts when the role isn't described. Under the live profile with no description, the message tells you to set `LIVE_RESET_COMMAND`.
- `cy.subjectId(name)` is a custom command that yields the id published under a guarantee name. It throws and lists the offered names if the name is missing. It is a command rather than a function because subjects change after `cy.restore('blank')`.
- `cy.accountOf(role)` is the command form of `seedAccount`. It reads the account when the command runs, which is after the test's reset.
- `fetchScenario` (internal) branches on the `liveProfile` and `apiUrl` Cypress env values. Live reads the `readScenarioFile` task, and an absent file becomes an empty description. Demo makes an HTTP request.
- `currentScenario` (internal) returns `globalThis.e2eScenario`, or an empty `{ scenario: null, accounts: {}, subjects: {} }` fallback.
- A global `before` hook calls `loadScenario()` once per spec file.
- `declare global` adds `e2eScenario` and the `subjectId` and `accountOf` types to `Cypress.Chainable`.

## Relationships
- It imports the types `E2ERole`, `ScenarioAccount` and `ScenarioDescription` from `tests/support/scenario-description.ts`, which defines the shared contract.
- The spec files in the graph (`src/modules/account/tests/e2e/a11y.cy.ts`, `account.visual.cy.ts`, `keyboard.cy.ts`, `password-reset.cy.ts`, `profile.cy.ts`, `two-factor.cy.ts`, `src/modules/observability/tests/e2e/consultations.cy.ts` and `tests/e2e/specs/locale.cy.ts`) are its neighbors. They are expected to use the commands and helpers it provides. That use isn't visible in this file.
- It sits beside `commands.ts`, `e2e.ts` and `fixtures.ts` in `tests/support/e2e/`. The file's text says `cy.restore()` calls `loadScenario`. The `readScenarioFile` task is also referenced but not defined here.

## Notes
- The description is stored on `globalThis` because Cypress bundles the support file and each spec separately. A module-level variable would give each bundle its own copy, and a restore would only refresh one of them.
- Specs should use the `cy.accountOf` command and should not import this file. Importing it registers the commands twice.
- A mistyped subject name fails at runtime, not at type-check time, because the list of names comes from the backend.
- A live checkout that never runs a reset has no description. This is treated as a normal state, not a failure, until something asks for an account or subject.
- The command is named `subjectId` because Cypress reserves `subject`.
>>>>>>> core
