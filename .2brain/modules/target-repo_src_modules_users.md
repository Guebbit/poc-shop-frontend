---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/users/
files: 34
<<<<<<< HEAD
updated: 2026-12-14T15:20:27.026870+00:00
=======
updated: 2026-12-19T06:54:49.508307+00:00
>>>>>>> core
---

# src/modules/users/

## Purpose

<<<<<<< HEAD
The `users` module is the admin-only user administration area of the app. It provides screens to list, view, create and edit users, soft-delete, restore and hard-delete them, and to change a user's role and active status. It is classed as a `generic` subdomain. Which controls appear depends on the server-provided `actions` on each user record and on route access rules.

## Key parts

- **Module wiring** (`module.ts`, `routes.ts`, `response-schemas.ts`, `index.ts`, `enums.ts`)
  - `module.ts` is the manifest. It registers routes, the nav entry, audit/event link targets, response schemas and locale loaders with the app's module registry (`AppModule` from `@/kernel/registry`).
  - `routes.ts` declares the vue-router records (list, create, view, edit). Each is lazy-loaded and carries a `meta.access` level that the router guard enforces.
  - `response-schemas.ts` holds the response-envelope contract rows for every operation the generated route table attributes to `users`.
  - `index.ts` is the public barrel for sibling modules.
  - `enums.ts` re-exports `@api` runtime enums, because `.vue` files can't import `@api` directly.
- **State and validation** (`store.ts`, `schemas.ts`)
  - `useUsersStore` is built on the toolkit's `useStructureCrudApi`, which supplies the record cache, filters, pagination, and CRUD and search actions. Hand-written actions add hard delete, restore, activate/deactivate, and role assignment and revocation. An `applyAccessChange` action turns a confirmed role/status choice into the right calls.
  - `schemas.ts` holds the Zod form schemas. Error messages are i18n thunks resolved at parse time, and length limits come from `@api/schemas`.
- **Views** (`views/`)
  - `UsersList.vue` is the search/list page with a filter form, a `DataTable` and per-row actions.
  - `UserTarget.vue` is the read-only detail page with a "Manage access" shortcut.
  - `UserCreate.vue` is the create form. It has no password field; the new owner is emailed a link to choose their own credential.
  - `UserEdit.vue` edits username, role, locale, phone, website and avatar. It has no email or password field. Role changes and deactivation go through a confirmation dialog.
- **Access dialog** (`components/UserAccessDialog.vue`, `composables/use-user-access-dialog.ts`, `composables/use-role-options.ts`)
  - The dialog has a role/active picker step and a confirm step. The confirm step lists the changes and warns about logout everywhere on deactivation, with an extra warning for self-deactivation.
  - `useUserAccessDialog()` wraps the dialog's `v-model` as an awaitable `request(...)`.
  - `useRoleOptions` offers only the roles the caller may assign, read from the `abilities` of `GET /account`.
- **Shared page labels** (`composables/use-user-summary.ts`) supplies the hero heading and subheading plus the role and status chips for `UserTarget.vue` and `UserEdit.vue`.
- **Tests** (`tests/`)
  - Vitest specs cover the store, schemas (including i18n and property tests against the API contract), route access declarations, record targets, figure labels, the dialog, and each view.
  - Cypress specs in `tests/e2e/` cover functional flows, failure paths, a11y, keyboard behavior of the dialog, role-based page access, and visual regression. They live inside the module so that deleting the module also deletes its coverage.

## How it connects

- **`src/modules/account/`**: `useRoleOptions` depends on the signed-in caller's `abilities`, published by `GET /account`.
- **`src/modules/orders/` and `src/modules/products/`**: these are sibling references for test conventions. `user-view.spec.ts` follows the orders `order-view.spec.ts` template, `users-list-view.spec.ts` follows the orders list sorting suite, and `store.spec.ts` has the same shape as the products store tests.
- **`src/infrastructure/`**: the kernel registry and toolkit pieces the module builds on, such as `AppModule`, the registry that the audit log and notification bell read, and `useStructureCrudApi`. `useDialogStore().confirm()` is the pattern the dialog composable mirrors.
- **`scripts/` and `scripts/e2e/`**: the shared e2e helpers (`sweepA11y`, `sweepVisual`, `actionTable`) the Cypress specs delegate to. Route lists come from the generated route table built from `openapi.yaml`.
- **Repository root**: the generated `@api` client and schemas, and `openapi.yaml`.

## Where to start

- `module.ts` shows what the module registers and how it plugs into the app. `routes.ts` next to it lists every screen.
- `store.ts` holds the data and mutation logic that all the views and the access dialog share.
=======
The `users` module holds the admin-only user management screens: list/search, create, view, and edit users, plus soft-delete, restore, hard-delete, and role and active-status changes. It registers itself with the app's module registry through a manifest, and it owns the users Pinia store, form validation, and per-module tests.

## Key parts

- **Module wiring**: `module.ts` is the manifest. It declares routes, a navigation entry, response schemas, locale loaders, and audit/event link targets. `routes.ts` holds the vue-router records, each with a lazy-loaded view and a `meta.access` level. `response-schemas.ts` declares the response-schema rows used to validate API envelopes for the `users` backend module. `index.ts` is the public barrel that sibling modules import from. `enums.ts` re-exports two runtime enums from `@api` for templates, since `.vue` files can't import `@api` directly.
- **Views** (`views/`):
  - `UsersList.vue` is the paginated search page, with filters, a `DataTable` and per-row actions.
  - `UserTarget.vue` is the read-only detail page, with a "Manage access" shortcut.
  - `UserCreate.vue` is the create form. It has no password field, because the new owner gets an emailed link.
  - `UserEdit.vue` edits profile fields. It has no email or password field. Role changes and deactivation go through a confirmation dialog.
  - Controls on these pages are driven by the server-supplied `actions` on each user record.
- **Store and schemas**: `store.ts` is `useUsersStore`. It is built on the toolkit's `useStructureCrudApi` and adds avatar multipart upload, hard delete, restore, activate/deactivate, and role assign/revoke. `schemas.ts` has the Zod create/edit schemas. Their length limits come from `@api/schemas`, and their error messages are i18n thunks resolved at parse time.
- **Access dialog**: `components/UserAccessDialog.vue` is a `v-model` role and active-status editor with a confirm step and a deactivation warning. `composables/use-user-access-dialog.ts` wraps it as an awaitable `request(...)`. `composables/use-role-options.ts` supplies role `v-select` options from the roles the caller may assign, as published in the `abilities` of `GET /account`.
- **Shared display**: `composables/use-user-summary.ts` defines the hero heading, subheading, and role and status chips used on both user pages.
- **Tests** (`tests/`):
  - Vitest specs cover the store, the schemas (including a property-style check against the API contract's `CreateUserBody`), schema i18n, route `meta.access`, record targets, figure labels, and each view and the dialog.
  - Cypress specs in `tests/e2e/` cover functional flows, failure paths, keyboard behavior, role-based access, accessibility, and visual regression. They live in the module so deleting the module also deletes its coverage.

## How it connects

- **`src/modules/account/`**: `use-role-options.ts` reads the `abilities` of `GET /account` to decide which roles the caller may assign. The dialog also treats the signed-in admin as a special case, with a stronger deactivation warning when the admin targets themselves.
- **`src/infrastructure/http/`**: the store tests mock the HTTP transport (`orvalMutator`) and inspect the raw requests the store sends. This is consistent with the store calling the generated API client over that transport.
- **`src/infrastructure/utils/`**: this is listed as a dependency, but the supplied files don't show how it is used.
- **`scripts/e2e/` and `scripts/lighthouse/`**: the Cypress specs use shared helpers (`sweepA11y`, `sweepVisual`, `actionTable`). The files don't show where those helpers live.
- **Repository root**: the module's `@api` and `@api/schemas` imports refer to the generated API contract (from `openapi.yaml`).

## Where to start

- `module.ts`: it shows what the module exposes (routes, navigation, schemas, locales, link targets) in one place.
- `store.ts`: it holds the data and action logic that the views rely on. Then read `views/UsersList.vue` to see how it is used.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_src_modules_users["src/modules/users/"]
<<<<<<< HEAD
    m_scripts["scripts/<br/>71 files"]
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_orders["src/modules/orders/<br/>65 files"]
    m_src_modules_products["src/modules/products/<br/>70 files"]
    m_src_modules_users --- m_scripts
=======
    m_scripts_e2e["scripts/e2e/<br/>34 files"]
    m_scripts_lighthouse["scripts/lighthouse/<br/>13 files"]
    m_src_infrastructure_http["src/infrastructure/http/<br/>19 files"]
    m_src_infrastructure_utils["src/infrastructure/utils/<br/>20 files"]
    m_src_modules_account["src/modules/account/<br/>99 files"]
    m_src_modules_account_views["src/modules/account/views/<br/>14 files"]
>>>>>>> core
    m_src_modules_users --- m_scripts_e2e
    m_src_modules_users --- m_src_infrastructure
    m_src_modules_users --- m_src_modules_account
    m_src_modules_users --- m_src_modules_orders
    m_src_modules_users --- m_src_modules_products
    style m_src_modules_users stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts|scripts/]] · [[target-repo_scripts_e2e|scripts/e2e/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_orders|src/modules/orders/]] · [[target-repo_src_modules_products|src/modules/products/]]

## Files
<<<<<<< HEAD
- `src/modules/users/components/UserAccessDialog.vue` — A dialog for an admin to change another user's (or their own) role and active status. It has two steps: a picker (role select plus active switch) and a confirm step. The confirm step names the target user and lists the changes. When the change deactivates the account, it warns that this logs the user out everywhere, with an extra warning if the target is the signed-in admin. It is one component with two entry points, and `useUserAccessDialog()` turns its `v-model` into an awaitable request.
- `src/modules/users/composables/use-role-options.ts` — A Vue composable that supplies the options for every role `v-select` in the users module. The roles come from the server, not a list in this repo. They are the roles the signed-in caller may assign, published as the `abilities` of `GET /account`. The picker therefore offers only what a write would accept, not a role the server would reject with `409`.
- `src/modules/users/composables/use-user-access-dialog.ts` — A promise wrapper around `UserAccessDialog.vue`. A caller awaits the admin's decision with `request(...).then((result) => ...)`, the same way it awaits `useDialogStore().confirm()`. It doesn't need its own open flag or resolver. The dialog stays a plain `v-model` component. This composable holds the logic that `UsersList.vue`, `UserTarget.vue` and `UserEdit.vue` would otherwise each reimplement.
- `src/modules/users/composables/use-user-summary.ts` — Provides the four read-only labels that both user pages (`UserTarget.vue` and `UserEdit.vue`) show about the routed user: hero heading, hero subheading, role chip and status chip. Each page keeps its own store read; only the wording logic lives here, so it is defined once.
- `src/modules/users/enums.ts` — Re-exports the runtime enum constants from the generated API (`@api`) that the users module's templates branch on. A `.vue` file may not import `@api` directly, so the enums are routed through this file and published by the module barrel.
- `src/modules/users/index.ts` — Public barrel for the Users module. It collects everything a sibling module is allowed to import from Users into one entry point, so other modules go through this file instead of reaching into internals.
- `src/modules/users/module.ts` — Module manifest for the `users` module. It registers the module's routes, navigation entry, audit/event link targets, response schemas and locale loaders with the app's module registry (`AppModule` from `@/kernel/registry`). The module covers admin-only user administration: list, detail, create and edit screens. Its doc comment classes it as a `generic` subdomain.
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
- `src/modules/users/tests/record-targets.spec.ts` — Vitest spec that checks which staff pages the `users` module declares for the records it owns. It reads them the way the audit log and the notification bell do: through the kernel registry, with only the `users` module installed.
- `src/modules/users/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` values declared by each users route. It reads the module's own route records directly, not a resolved router, so it needs neither the locale prefix nor the rest of the app. A route that silently loses `meta.access` looks the same as a public one. For that reason the expected values are written out literally instead of being derived. The router spec checks that enforcement is attached. This spec checks that the declarations exist.
- `src/modules/users/tests/schemas-i18n.spec.ts` — A Vitest spec proving that the users module's Zod schemas and its locale dictionaries agree. Validation messages must follow the active locale and re-resolve at parse time. The general mechanism (thunked Zod messages) is tested elsewhere, in `tests/cross-cutting/schemas-i18n.spec.ts`, with an invented schema. This file lives with the domain and checks the real users schemas against the module's real English and Italian locale dictionaries.
- `src/modules/users/tests/schemas.property.spec.ts` — Property-style test that checks the user form schema (`usersSchema`) against the API contract's generated `CreateUserBody` Zod schema. `schemas.spec.ts` pins individual boundaries. This file asks the broader question: does the form accept every body the API accepts, and reject every body the API rejects because of a field the form validates? Because payloads are generated from the contract, a contract change flows into this test automatically.
- `src/modules/users/tests/schemas.spec.ts` — Vitest unit tests for the user form's validation rules in `src/modules/users/schemas.ts` (email, username, password). Length bounds are imported from `@api/schemas` rather than hard-coded, so a contract change moves the tests with the form. The file's header says error message text belongs to a separate spec (`schemas-i18n.spec.ts`), so this file covers only the rules.
- `src/modules/users/tests/store.spec.ts` — Unit tests for `useUsersStore` (`../store`). They mock the transport function `orvalMutator` directly rather than `@api`, because the multipart encoding lives in the generated client. The tests then inspect the raw requests the store's actions send. The suite has the same shape as the products store tests. It adds one users-specific check: a password passed to `updateUser` must not end up in client-side store state.
- `src/modules/users/tests/user-access-dialog.spec.ts` — Vitest spec for `UserAccessDialog.vue`. It mounts the component directly with Vuetify's `v-dialog` stubbed to a plain `<div><slot /></div>`, so the content renders whatever the open state. It covers the picker → confirm flow, the skip-picker entry that `UserEdit.vue` uses, the self-deactivation warning, the confirm payload (only changed fields), and which controls the picker enables.
=======
- `src/modules/users/components/UserAccessDialog.vue` — A role and active-status editor for an admin acting on a user's account (their own included). It offers a role select and an active toggle, followed by a confirm step. The confirm step names the target user and warns about deactivation, which logs the user out everywhere. That warning is stronger when the target is the signed-in admin. It is a plain `v-model` component. `useUserAccessDialog()` turns it into an awaitable request.
- `src/modules/users/composables/use-role-options.ts` — A composable that supplies the options for every role `v-select` in the users module. The list of roles comes from the server, not from this repo. It is the roles the signed-in caller may assign, as published in the `abilities` of `GET /account`. The picker therefore offers only what the write would accept, and not a role the server would reject with `409`.
- `src/modules/users/composables/use-user-access-dialog.ts` — A promise wrapper around `UserAccessDialog.vue`. A caller awaits the admin's decision with `request(...).then((result) => ...)`, the same way it awaits `useDialogStore().confirm()`. It does not have to wire its own open flag and resolver. The dialog stays a plain `v-model` component, and this composable holds the open state and the pending promise that three call sites would otherwise each reimplement.
- `src/modules/users/composables/use-user-summary.ts` — Provides the four read-only labels shown about the routed user on both user pages: hero heading, hero subheading, role chip and status chip. It consists only of `computed`s over an already-loaded user, so each page keeps its own store read and the wording is defined once.
- `src/modules/users/enums.ts` — Re-exports two runtime enum constants from the generated API (`@api`) for the users module. `.vue` files may not import `@api` directly, so templates that branch on these enums get them through this file and the module barrel instead.
- `src/modules/users/index.ts` — Public barrel for the Users module. It collects everything a sibling module is allowed to import from Users into one entry point.
- `src/modules/users/module.ts` — Module manifest for the `users` module. It registers the admin-only user screens (list, detail, create, edit) with the app's module registry by declaring routes, a navigation entry, response schemas, locale loaders, and audit/event link targets.
- `src/modules/users/response-schemas.ts` — Declares the response-schema rows for the `users` backend module. These rows cover every operation that the generated route table (built from `openapi.yaml`'s `x-module` stamps) attributes to `users`. They are used to validate response envelopes against the API contract.
- `src/modules/users/routes.ts` — Route table for the users module. It declares the vue-router records for listing, creating, viewing and editing users. Each record pairs a path with a lazy-loaded view and a `meta.access` level that the router guard enforces.
- `src/modules/users/schemas.ts` — Defines the Zod validation schemas for the user forms (create/edit). Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time instead of at schema-definition time. Length limits come from the generated API contract in `@api/schemas`.
- `src/modules/users/store.ts` — Pinia store (`useUsersStore`, id `'users'`) for the users resource. It builds users CRUD, a record cache, and paginated search on the toolkit's `useStructureCrudApi`. It adds a multipart branch for avatar uploads, plus hand-written actions for hard delete, restore, activate/deactivate, and role assignment and revocation.
- `src/modules/users/tests/e2e/a11y.cy.ts` — Declares the Cypress accessibility sweep for the users module. It passes a list of routes to the shared `sweepA11y` helper, which signs in as the `admin`. The file sits inside the module so that deleting the module also deletes its a11y coverage. A central list would keep naming routes the app no longer serves. According to the file's header, `tests/cross-cutting/a11y-coverage.spec.ts` asserts that every routed module has one of these files.
- `src/modules/users/tests/e2e/actions.cy.ts` — Cypress e2e spec for the users module's failure paths. It feeds a table of cases to the shared `actionTable` runner. Each case answers a request with a server fault. The spec checks that the UI shows the alert, keeps what the user typed, and works again once the stub is removed.
- `src/modules/users/tests/e2e/keyboard.cy.ts` — A Cypress end-to-end spec that checks the keyboard behavior of the users module's access dialog. The dialog is a modal that follows the WAI-ARIA Dialog pattern. Focus moves into the dialog on open, Tab stays inside it, Escape closes it without writing anything, and focus returns to the opener.
- `src/modules/users/tests/e2e/roles.cy.ts` — Cypress e2e spec that checks who may open the people (users) pages. For each page listed, every persona visits it, and the browser's behavior must match what that persona's own permission rules say. It lives inside the users module so that deleting the module also deletes its sweep.
- `src/modules/users/tests/e2e/users.cy.ts` — Cypress end-to-end spec that drives the real app to cover the functional behavior of the admin-only users module: list, create, edit, soft-delete/restore, and hard-delete. Accessibility and visual checks live in separate specs.
- `src/modules/users/tests/e2e/users.visual.cy.ts` — Cypress visual-regression spec for the users module. It declares which users-module routes get screenshot-compared and hands them to the shared `sweepVisual` helper, which does the actual work.
- `src/modules/users/tests/figure-labels-i18n.spec.ts` — A Vitest spec that guards the admin overview's `users` figure labels. Each total that `users` adds to the admin overview needs a `figure.users.*` i18n label in both `en` and `it`. Without one, `AdminOverviewTab.vue` falls back to showing the raw key. The key under test is the backend's `users.total`.
- `src/modules/users/tests/record-targets.spec.ts` — A Vitest spec that checks which staff pages the `users` module declares for the records it owns. It reads those declarations the way the audit log and the notification bell do. It goes through the kernel registry with only the users module installed.
- `src/modules/users/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` declared on every route in the users module. A route that silently loses `meta.access` looks the same as a public one, so the expected values are written out explicitly rather than derived. The spec checks that the declarations exist. The router spec covers whether enforcement is actually attached.
- `src/modules/users/tests/schemas-i18n.spec.ts` — Domain-level test proving that the users module's Zod schemas and its locale dictionaries agree: validation messages follow the active locale. The general mechanism (a thunked Zod message re-resolves at parse time) is tested once elsewhere, in `tests/cross-cutting/schemas-i18n.spec.ts`, with an invented schema. This file checks the real users schemas against the module's English and Italian locale dictionaries, so it lives with the module.
- `src/modules/users/tests/schemas.property.spec.ts` — A property-style Vitest suite that checks the user form schema (`usersSchema`) against the API contract's generated `CreateUserBody` Zod schema. `schemas.spec.ts` pins individual boundaries. This file asks the general question: does the form accept every body the API accepts, and reject every body the API rejects because of a field the form validates? Payloads are generated from the contract, so a contract change automatically changes the tests.
- `src/modules/users/tests/schemas.spec.ts` — Vitest suite for the user form's validation rules in `src/modules/users/schemas.ts`: email, username and password. Length bounds are imported from `@api/schemas`, so the tests follow the API contract instead of hard-coded numbers. Error message text is covered elsewhere, in `schemas-i18n.spec.ts`. This file tests only the rules.
- `src/modules/users/tests/store.spec.ts` — Unit tests for the users Pinia store (`useUsersStore`). They mock the HTTP transport (`orvalMutator`) rather than `@api`, because the multipart encoding lives in the generated client. The tests inspect the raw requests the store's actions send. The file follows the same shape as the products store spec. It adds one assertion with no products equivalent: a password passed to `updateUser` must not end up in client-side store state.
- `src/modules/users/tests/user-access-dialog.spec.ts` — Vitest unit spec for `UserAccessDialog.vue`. It mounts the component directly, with Vuetify's `VDialog` stubbed as a plain `<div><slot /></div>` so the content renders regardless of open state (the same technique as `entries-import-dialog.spec.ts`). It covers the picker → confirm flow, the skip-picker entry used by `UserEdit.vue`, the self-deactivation warning, the "only changed fields" payload, and which controls the picker enables.
>>>>>>> core
- `src/modules/users/tests/user-create-view.spec.ts` — Vitest spec for the admin create-user page (`UserCreate.vue`). It mounts the real view against a real memory-history router and checks the following:
- `src/modules/users/tests/user-edit-view.spec.ts` — Vitest spec that mounts the real admin `UserEdit` page against a real memory-history router and a mocked HTTP transport. It checks what the page sends when saving: the role is never part of the `PATCH` body. A role change goes through its own endpoint after a confirm dialog, and an unchanged role goes nowhere. `UserAccessDialog` is stubbed, because its picker and confirm behaviour is covered by `user-access-dialog.spec.ts`.
- `src/modules/users/tests/user-target-view.spec.ts` — Vitest spec for the admin user-detail page (`UserTarget.vue`). It mounts the real page against a real memory-history router built from the enabled modules' routes. HTTP is mocked at the `orvalMutator` boundary. It checks that controls are gated by the row's own `actions`, that staff get no second-factor control, and that the "Manage access" confirm flow works. The flow is driven through a stubbed `UserAccessDialog`. That dialog's own behaviour is tested in `user-access-dialog.spec.ts`.
- `src/modules/users/tests/user-view.spec.ts` — Vitest spec for the user detail page (`UserTarget.vue`). It mounts the real component against a real memory-history router and checks one behavior: the "History" link renders only for a visitor who holds `read:AuditLog` (CASL subject `AuditLog`). It follows the same template as the order view spec in the orders module (`order-view.spec.ts`).
- `src/modules/users/tests/users-list-view.spec.ts` — Page-level Vitest spec for the users list view. It covers three areas: server-side header sorting, per-row action buttons driven by each row's `actions` object, and the table's state when the search fails. It uses the same template as the orders list's "sorting from the header" suite. The sort plumbing itself belongs to `useServerSort`, not this file.
- `src/modules/users/views/UserCreate.vue` — Admin-facing "create user" page. It renders a form (email, username, optional avatar, role, locale, active switch) and creates the user through the users store. There is no password field. The page tells the admin that the new owner is emailed a link to choose their own credential.
- `src/modules/users/views/UserEdit.vue` — Admin page for editing an existing user: username, role, locale, phone, website and avatar. It deliberately has no email or password field, because credentials belong to their owner. Each control is enabled or hidden according to the server-provided `actions` on the user record. Role changes and deactivation are gated by a confirmation dialog.
- `src/modules/users/views/UserTarget.vue` — Read-only user detail page. It loads one user by route `id` and shows their identity fields, role, status and timestamps. It also offers a "Manage access" shortcut (`UserAccessDialog`) for changing role or active status without opening the full edit form. Controls are driven by the row's server-provided `actions` for the current caller. There is deliberately no staff control for a user's password or second factor.
- `src/modules/users/views/UsersList.vue` — Users list/search page (component name `UsersListPage`). It connects the users store's paginated search to a filter form and a `DataTable`. Each row has actions for view, edit, delete, hard-delete, restore and managing access. The file has two script blocks: a plain one that sets the component `name`, and a `<script setup>` with the logic.

---
[[target-repo_INDEX|← target-repo index]]
