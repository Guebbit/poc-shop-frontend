---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/users/
files: 34
updated: 2026-12-19T12:41:15.924991+00:00
---

# src/modules/users/

## Purpose

The `users` module holds the admin-only user management screens: list/search, create, view, and edit. It also covers the access changes an admin can make (role and active status), the user-form validation, and the module's response-contract declarations. Everything is registered through a single manifest, so adding or deleting the folder turns the domain on or off. That includes its routes, nav entry, response schemas and e2e coverage.

## Key parts

- **Manifest and wiring** (`module.ts`, `routes.ts`, `response-schemas.ts`, `index.ts`, `enums.ts`)
  - `module.ts` registers the module with the app's registry. It supplies routes, a navigation entry, audit/event link targets, response schemas and locale loaders.
  - `routes.ts` holds the lazy-loaded route records, each with a `meta.access` level that the router guard enforces.
  - `response-schemas.ts` declares the response-envelope schemas for every operation the generated route table attributes to `users`.
  - `index.ts` is the barrel that sibling modules import from.
  - `enums.ts` re-exports generated `@api` enums, because `.vue` files can't import `@api` directly.
- **Views** (`views/`)
  - `UsersList.vue` is the paginated search page with per-row actions: view, edit, delete, hard-delete, restore and manage access.
  - `UserTarget.vue` is the read-only detail page, with a shortcut dialog for role and status.
  - `UserEdit.vue` edits username, role, locale, phone, website and avatar. It has no email or password field.
  - `UserCreate.vue` is the create form. It has no password field, because the new user is emailed a link to set their own credential.
  - Controls on these pages are driven by the server-provided `actions` on each user record.
- **Store** (`store.ts`)
  - `useUsersStore` is built on the toolkit's `useStructureCrudApi`, which supplies the record cache, filters, pagination and CRUD/search actions.
  - It adds hand-written actions for hard delete, restore, activate/deactivate, and role assign/revoke.
  - `applyAccessChange` turns a confirmed role/status choice into the right calls.
- **Access dialog** (`components/UserAccessDialog.vue`, `composables/use-user-access-dialog.ts`)
  - `UserAccessDialog.vue` is a two-step dialog: pick role and active status, then confirm. It warns on deactivation, including self-deactivation.
  - `use-user-access-dialog.ts` wraps it so callers can `await request(...)` instead of managing open state themselves.
- **Composables** (`composables/`)
  - `use-role-options.ts` supplies role `v-select` options from the `abilities` returned by `GET /account`, so only roles the caller may assign are offered.
  - `use-user-summary.ts` provides the shared hero heading, subheading, role chip and status chip labels for the two user pages.
- **Validation** (`schemas.ts`): Zod schemas for the create/edit forms. Error messages are i18n thunks that resolve at parse time, and length limits come from `@api/schemas`.
- **Tests** (`tests/`)
  - Vitest specs cover the store, schemas (including a property test against the API's `CreateUserBody`), i18n labels and messages, route access metadata, record targets, the dialog, and each view.
  - Cypress specs in `tests/e2e/` cover the functional flows, failure paths, a11y, keyboard behavior of the dialog, per-persona access, and visual regression. Several delegate to shared helpers such as `sweepA11y`, `actionTable` and `sweepVisual`.

## How it connects

- **`src/modules/account/`**: `use-role-options.ts` reads the caller's assignable roles from `GET /account`, which publishes them as `abilities`. The module's specs also check the CASL permission rules, such as `read:AuditLog`.
- **`src/infrastructure/`**: the module plugs into the app's module registry, router guard, and the toolkit's CRUD store (`useStructureCrudApi`). It uses the shared dialog store pattern (`useDialogStore().confirm()`) and the generated `@api` contract. The `orvalMutator` transport is mocked in its tests.
- **`src/modules/orders/` and `src/modules/products/`**: no runtime dependency is described. The module's tests follow the same templates as theirs (`order-view.spec.ts`, the orders list sorting suite, and the products store tests).
- **`scripts/` (`audit/`, `e2e/`) and the repo root**: the Cypress specs rely on shared sweep helpers and the e2e setup. Audit and event link targets declared in `module.ts` let the audit log and notification bell link to user pages.

## Where to start

- `module.ts`: shows everything the module contributes in one place, and links to the routes, schemas and locales.
- `store.ts`: holds the data and action logic that the views build on, including the access-change flow. Read `views/UsersList.vue` next to see it in use.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_users["src/modules/users/"]
    m_scripts["scripts/<br/>79 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_scripts_e2e["scripts/e2e/<br/>35 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_users --- m_scripts
    m_src_modules_users --- m_scripts_audit
    m_src_modules_users --- m_scripts_e2e
    m_src_modules_users --- m_src_infrastructure
    m_src_modules_users --- m_src_modules_account
    m_src_modules_users --- m_src_modules_orders
    m_src_modules_users --- m_src_modules_products
    style m_src_modules_users stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_products|src/modules/products/]]

## Files
- `src/modules/users/components/UserAccessDialog.vue` — A dialog for an admin to change another user's (or their own) role and active status. It has a picker step (role select plus active switch) and a confirm step. The confirm step summarizes the changes and warns when the change deactivates the account, including when the target is the signed-in admin. `useUserAccessDialog()` wraps this plain `v-model` component so callers can await it as a request.
- `src/modules/users/composables/use-role-options.ts` — A Vue composable that supplies the options for every role `v-select` in the users module. The roles come from the server, not a list in this repo. They are the roles the signed-in caller may assign, published as the `abilities` of `GET /account`. The picker therefore offers only what a write would accept, not a role the server would reject with `409`.
- `src/modules/users/composables/use-user-access-dialog.ts` — A promise wrapper around `UserAccessDialog.vue`. A caller awaits the admin's decision with `request(...).then((result) => ...)`, the same way it awaits `useDialogStore().confirm()`. It doesn't need its own open flag or resolver. The dialog stays a plain `v-model` component. This composable holds the logic that `UsersList.vue`, `UserTarget.vue` and `UserEdit.vue` would otherwise each reimplement.
- `src/modules/users/composables/use-user-summary.ts` — Provides the four read-only labels shown on both user pages (`UserTarget.vue` and `UserEdit.vue`) about the routed user: hero heading, hero subheading, role chip and status chip. It exists so the wording lives in one place, while each page keeps its own store read and passes the loaded user in.
- `src/modules/users/enums.ts` — Re-exports the runtime enum constants from the generated API (`@api`) that the users module's templates branch on. A `.vue` file may not import `@api` directly, so the enums are routed through this file and published by the module barrel.
- `src/modules/users/index.ts` — Public barrel for the Users module. It collects everything a sibling module is allowed to import from Users into one entry point, so other modules go through this file instead of reaching into internals.
- `src/modules/users/module.ts` — Module manifest for the `users` module. It registers the admin-only user screens (list, detail, create, edit) with the app's module registry by supplying routes, a navigation entry, audit/event link targets, response schemas and locale loaders.
- `src/modules/users/response-schemas.ts` — Declares the response-envelope schema rows for the `users` backend module. It covers every operation that the generated route table (generated from `openapi.yaml`'s `x-module` stamps) attributes to `users`. The module manifest registers these rows, so enabling the domain turns its contract validation on and deleting the folder turns it off.
- `src/modules/users/routes.ts` — Route table for the users module. It declares the vue-router records for listing, creating, viewing and editing users. Each record pairs a path with a lazy-loaded view and a `meta.access` level that the router guard enforces.
- `src/modules/users/schemas.ts` — Defines the Zod validation schemas for the user forms (create/edit). Error messages are i18n thunks (`error: () => translate(...)`), so they are resolved when a value is parsed, not when the schema is defined. This means a language change is picked up without rebuilding the schemas. Length limits come from the generated API contract (`@api/schemas`).
- `src/modules/users/store.ts` — Pinia store (`useUsersStore`, id `'users'`) for the users resource. It uses the toolkit's `useStructureCrudApi` to provide a record cache, filters, pagination, and CRUD and search actions. It also adds hand-written actions for hard delete, restore, activate/deactivate, and role assignment and revocation. A further `applyAccessChange` action turns a confirmed role/status choice into the right calls. Only its doc comment describes that action, because its body is past the part of the file shown here.
- `src/modules/users/tests/e2e/a11y.cy.ts` — Declares the Cypress accessibility sweep for the users module. It passes a list of routes to the shared `sweepA11y` helper, which signs in as the admin. The file sits inside the module so that deleting the module also deletes its a11y coverage. A central list could be left naming routes that no longer exist.
- `src/modules/users/tests/e2e/actions.cy.ts` — Cypress e2e spec for the users module's failure paths. It feeds a table of cases to the shared `actionTable` runner. Each case answers a request with a server fault, then checks that the UI shows the alert, keeps what the user typed, and works again once the stub is removed.
- `src/modules/users/tests/e2e/keyboard.cy.ts` — A Cypress end-to-end spec that checks the keyboard behavior of the users module's access dialog. The dialog follows the WAI-ARIA modal Dialog pattern. Focus moves into the dialog on open and Tab stays inside it. Escape closes it without writing anything, and focus returns to the opener.
- `src/modules/users/tests/e2e/roles.cy.ts` — A Cypress e2e spec that checks who may open the people (users) pages. For each page listed, every persona visits and the browser result must match what that persona's own permission rules say. It sits inside the users module, so deleting the module also deletes its sweep.
- `src/modules/users/tests/e2e/users.cy.ts` — Cypress end-to-end spec that drives the real app to cover the functional behavior of the admin-only users module: list, create, edit, soft-delete/restore and hard-delete. Accessibility and visual checks live in separate specs.
- `src/modules/users/tests/e2e/users.visual.cy.ts` — Cypress visual-regression spec for the users module. It declares which routes to screenshot and delegates the work to the shared `sweepVisual` helper.
- `src/modules/users/tests/figure-labels-i18n.spec.ts` — A Vitest spec that checks every total the `users` module adds to the admin overview has a `figure.users.*` label in both the `en` and `it` locales. `AdminOverviewTab.vue` falls back to showing the raw key when a total has no label, and this test guards against that. The key it checks is the backend's `users.total`.
- `src/modules/users/tests/record-targets.spec.ts` — A Vitest spec that checks which staff pages the `users` module declares for the records it owns. It reads them the way the audit log and notification bell do: through the registry, with only the users module installed.
- `src/modules/users/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` values declared by each users route. It reads the module's own route records directly, not a resolved router, so it needs neither the locale prefix nor the rest of the app. A route that silently loses `meta.access` looks the same as a public one. For that reason the expected values are written out literally instead of being derived. The router spec checks that enforcement is attached. This spec checks that the declarations exist.
- `src/modules/users/tests/schemas-i18n.spec.ts` — Domain-level test proving that the users module's Zod schemas and its locale dictionaries agree: validation messages follow the active locale. The general mechanism (thunked Zod messages re-resolving at parse time) is tested once, with an invented schema, in `tests/cross-cutting/schemas-i18n.spec.ts`. This file lives with the domain and checks the real schemas against the module's own English and Italian message dictionaries.
- `src/modules/users/tests/schemas.property.spec.ts` — Property-style test that checks the user form schema (`usersSchema`) against the API contract's generated `CreateUserBody` Zod schema. `schemas.spec.ts` pins individual boundaries. This file asks the broader question: does the form accept every body the API accepts, and reject every body the API rejects because of a field the form validates? Because payloads are generated from the contract, a contract change flows into this test automatically.
- `src/modules/users/tests/schemas.spec.ts` — Vitest unit tests for the user form's validation rules in `src/modules/users/schemas.ts` (email, username, password). Length bounds are imported from `@api/schemas` rather than hard-coded, so a contract change moves the tests with the form. The file's header says error message text belongs to a separate spec (`schemas-i18n.spec.ts`), so this file covers only the rules.
- `src/modules/users/tests/store.spec.ts` — Unit tests for `useUsersStore` (`../store`). They mock the transport function `orvalMutator` directly rather than `@api`, because the multipart encoding lives in the generated client. The tests then inspect the raw requests the store's actions send. The suite has the same shape as the products store tests. It adds one users-specific check: a password passed to `updateUser` must not end up in client-side store state.
- `src/modules/users/tests/user-access-dialog.spec.ts` — Vitest spec for `UserAccessDialog.vue`. It mounts the component directly with Vuetify's `v-dialog` stubbed to a plain `<div><slot /></div>`, so the content renders whatever the open state. It covers the picker → confirm flow, the skip-picker entry that `UserEdit.vue` uses, the self-deactivation warning, the confirm payload (only changed fields), and which controls the picker enables.
- `src/modules/users/tests/user-create-view.spec.ts` — Vitest spec for the admin create-user page (`UserCreate.vue`). It mounts the real view against a real memory-history router and checks the following:
- `src/modules/users/tests/user-edit-view.spec.ts` — Vitest spec that mounts the real admin `UserEdit` page against a real memory-history router and a mocked HTTP transport. It checks what the page sends when saving: the role is never part of the `PATCH` body. A role change goes through its own endpoint after a confirm dialog, and an unchanged role goes nowhere. `UserAccessDialog` is stubbed, because its picker and confirm behaviour is covered by `user-access-dialog.spec.ts`.
- `src/modules/users/tests/user-target-view.spec.ts` — Vitest spec for the admin user-detail page (`UserTarget.vue`). It mounts the real page against a real memory-history router built from the enabled modules' routes. HTTP is mocked at the `orvalMutator` boundary. It checks that controls are gated by the row's own `actions`, that staff get no second-factor control, and that the "Manage access" confirm flow works. The flow is driven through a stubbed `UserAccessDialog`. That dialog's own behaviour is tested in `user-access-dialog.spec.ts`.
- `src/modules/users/tests/user-view.spec.ts` — Vitest spec for the user detail page (`UserTarget.vue`). It mounts the real component against a real memory-history router and checks one behavior: the "History" link renders only for a visitor who holds `read:AuditLog` (CASL subject `AuditLog`). It follows the same template as the order view spec in the orders module (`order-view.spec.ts`).
- `src/modules/users/tests/users-list-view.spec.ts` — Page-level Vitest spec for the users list view. It covers three areas: server-side header sorting, per-row action buttons driven by each row's `actions` object, and the table's state when the search fails. It uses the same template as the orders list's "sorting from the header" suite. The sort plumbing itself belongs to `useServerSort`, not this file.
- `src/modules/users/views/UserCreate.vue` — Admin-facing "create user" page. It renders a form (email, username, optional avatar, role, locale, active switch) and creates the user through the users store. There is no password field. The page tells the admin that the new owner is emailed a link to choose their own credential.
- `src/modules/users/views/UserEdit.vue` — Admin page for editing an existing user: username, role, locale, phone, website and avatar. It deliberately has no email or password field, because credentials belong to their owner. Each control is enabled or hidden according to the server-provided `actions` on the user record. Role changes and deactivation are gated by a confirmation dialog.
- `src/modules/users/views/UserTarget.vue` — Read-only user detail page. It loads one user by route `id` and shows the user's identity, role, status and timestamps. It also offers a shortcut dialog for changing role or active status without opening the full edit form. Controls are driven by the row's server-provided `actions` (key and rank for this caller on this account). There is deliberately no staff control for a user's password or second factor.
- `src/modules/users/views/UsersList.vue` — Users list/search page (component name `UsersListPage`). It connects the users store's paginated search to a filter form and a `DataTable`. Each row has actions for view, edit, delete, hard-delete, restore and managing access. The file has two script blocks: a plain one that sets the component `name`, and a `<script setup>` with the logic.

---
[[target-repo_INDEX|← target-repo index]]
