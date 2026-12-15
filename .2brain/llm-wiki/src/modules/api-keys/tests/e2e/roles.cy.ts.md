---
source: src/modules/api-keys/tests/e2e/roles.cy.ts
source_sha256: 31f7139c6addc7e751e3aa881317864f4fe986f6668eaef691e5e064092f87db
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T10:45:34.901081+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/e2e/roles.cy.ts

## Purpose
Cypress e2e spec that checks who may open the API key pages. Each persona visits the pages listed here, and the browser's behavior must match what that persona's own permission rules say. It lives inside the `api-keys` module so that deleting the module also deletes its role sweep.

## Key elements
- `sweepRoles('api-keys', [...])`: the only call in the file. It is imported from the shared helper and receives the module name and a list of cases.
- Case `keys`: route `/en/api-keys`. Permission is `['read', 'ApiKey']`. It also gives `menuHref: '/en/api-keys'` and `pageRoot: '#api-keys-list-page'`.
- Case `key create`: route `/en/api-keys/create`. Permission is `['create', 'ApiKey']`. It gives `pageRoot: '#api-key-create-page'` and no `menuHref`.

## Relationships
- Imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`. That helper holds the sweep logic, and this file only supplies the case list (per the module doc comment).

## Notes
- The case fields appear to mean: `can` is the action and subject pair to check, `menuHref` is a menu link to check, and `pageRoot` is the selector of the page's root element. The file itself does not define these semantics. They are implemented in `role-sweep.ts`.
- Routes are hard-coded with the `/en` locale prefix.
- Only the `keys` case declares a `menuHref`, so only that case has a menu link to check.
