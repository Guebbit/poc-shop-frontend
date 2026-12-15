---
source: src/modules/observability/tests/e2e/roles.cy.ts
source_sha256: d8aba8fe22b9083f9bae61e219025e47f5628e89cda543e0de708251a3e30bd6
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T11:47:54.972652+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/e2e/roles.cy.ts

## Purpose
Cypress end-to-end case list for the observability module's access control. For each persona, it checks that the browser agrees with that persona's own rules about who may open the platform pages and the audit trail. It sits inside the module, so deleting the module also deletes its sweep.

## Key elements
- `sweepRoles('observability', [...])`: the only call in the file. It is imported from the shared helper and given the module name plus a list of case objects.
- Case fields: `name`, `route`, `can` (a permission tuple), `menuHref` (the menu link expected for that page) and `pageRoot` (the root element selector of the page).
- Cases defined:
  - `administration`: `/en/admin`, `can: ['read', 'ObservabilitySnapshot']`, root `#admin-page`.
  - `realtime`: `/en/playground/realtime`, `can: ['read', 'ObservabilitySnapshot']`, root `#realtime-playground-page`.
  - `audit trail`: `/en/audit`, `can: ['read', 'AuditLog']`, root `#audit-log-page`.

## Relationships
- Imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`, which holds the helper logic. This file supplies only the data (the case list).

## Notes
- The file doesn't show how `sweepRoles` uses each field. The exact assertions, such as how personas are chosen or how `can` is evaluated, live in the helper.
- Routes are hard-coded to the `/en` locale.
