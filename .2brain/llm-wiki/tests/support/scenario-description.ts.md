---
source: tests/support/scenario-description.ts
source_sha256: 9b8930b473887f9811aa8f72cecbf2198268adc50e77696c235524ce4e6827a0
context_sha256: f8a740b8fc87ff464f335920a4553142a2e44c53d80fa623da51f11f690e77de
generated_at: 2026-12-14T14:31:21.709971+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/scenario-description.ts

## Purpose
Defines the Cypress-free types describing what a running backend says it seeded: the logins and one row id per guarantee name. Because it has no Cypress dependency, both the Cypress support code (`tests/support/e2e/scenario.ts`, which loads it) and the Node Lighthouse runner (`scripts/lighthouse/`, which reads `GET /__test/scenario`) share a single shape.

## Key elements
- `ScenarioAccount` — one seeded login:
  - `email` and `password` (the demo passwords; a deployment overrides them in its own `.env`).
  - `backupCodes?`: single-use codes, published only for the two-factor persona.
  - `totpSecret?`: base32 secret of the authenticator app a staff account is armed with. A staff role grants nothing without one, so login asks for a code on top of the password. Absent for a shopper.
- `ScenarioDescription` — the whole backend answer:
  - `scenario`: the scenario name as the backend gave it, or `null` if nothing described itself.
  - `accounts`: every seeded login, keyed by role name.
  - `subjects`: guarantee name → row id. Empty for a scenario that promises nothing, like `blank`.
- `E2ERole` — string-literal union of the 13 seeded accounts every compatible backend provides:
  - Roles: `admin`, `user`, `editor`, `moderator`.
  - Personas, each a customer in one state: `unverified`, `twoFactor` (email 2FA with known backup codes), `pendingEmail`, `banned` (login refused), `secondUser` (verified customer with an address book, the second buyer).
  - Staff: `manager`, `warehouse`, `support` (the shop roles of those names) and `operator` (platform `operator` role only, no shop membership).

## Relationships
- `tests/support/e2e/scenario.ts` loads this module for the Cypress side; `scripts/lighthouse/` (including `collect.ts` and `run.ts`) reads `GET /__test/scenario` from the Node side, per the module docblock.
- The other Cypress support files and the journey spec in the graph (`commands.ts`, `fixtures.ts`, `harness.ts`, `steps.ts`, `action-table.ts`, the a11y, role and visual sweeps, and `op19-only-a-role-manager-hands-out-roles.cy.ts`) are neighbors in the dependency graph. The file itself only shows the shared shape (the `E2ERole` names, accounts and subjects) they would use.
- `tests/support/lighthouse/case.ts` is likewise a graph neighbor on the Lighthouse side.

## Notes
- The file contains only types, with no runtime code, so it is safe to import from both Cypress and plain Node.
- `E2ERole` is documented as the set every pairable backend seeds, so a role name added here implies every backend must seed it.
