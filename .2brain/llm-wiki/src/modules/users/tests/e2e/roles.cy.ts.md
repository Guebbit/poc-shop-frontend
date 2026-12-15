---
source: src/modules/users/tests/e2e/roles.cy.ts
source_sha256: 256a34a73fc438b89c795a8d35d332a459f1ec7f2cdae45e506ff40e3af0e641
context_sha256: d3b9fdbd1aaf4586ad3d85087598aa4466738aa4261861580ddc6cf9e8ae15e2
generated_at: 2026-12-14T13:07:30.885189+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/e2e/roles.cy.ts

## Purpose
A Cypress e2e spec that checks who may open the people (users) pages. For each page listed, every persona visits and the browser result must match what that persona's own permission rules say. It sits inside the users module, so deleting the module also deletes its sweep.

## Key elements
- `sweepRoles('users', [...])`: the only call in the file. It runs the shared role sweep for the `users` module with a list of cases.
- Case `users list`: route `/en/users`. It needs `['read', 'User']`, has a menu link to `/en/users`, and its page root is `#users-list-page`.
- Case `a user page`: the route is resolved at runtime with `cy.accountInRole('unverified')`, giving `/en/users/<id>`. It needs `['read', 'User']`, and its page root is `h1`.
- Case `user create`: route `/en/users/create`. It needs `['create', 'User']`, and its page root is `#user-create-page`.
- Case `user edit`: the route is resolved at runtime from an `unverified` account, giving `/en/users/<id>/edit`. It needs `['update', 'User']`, and its page root is `#user-edit-page`.

## Relationships
- Imports `sweepRoles` from `tests/support/e2e/role-sweep.ts`. That helper holds the sweep logic, and this file only supplies the case list.

## Notes
- Each case has a `name`, a `route` (a string, or a function that returns a Cypress chain yielding the path), a `can` pair of `[action, subject]`, and a `pageRoot` selector. `menuHref` is optional, and only the list case sets it.
- Routes are hard-coded to the `/en` locale.
- The dynamic routes use an account in the `unverified` role as the target user.
- What `sweepRoles` does with these fields isn't visible here. Check `role-sweep.ts` for the details.
