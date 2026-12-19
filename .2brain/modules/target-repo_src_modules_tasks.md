---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/tasks/
files: 32
updated: 2026-12-19T12:41:04.599658+00:00
---

# src/modules/tasks/

## Purpose

The `tasks` module provides two things. One is a public contact form that visitors can use without logging in. The other is a staff-only task inbox where those messages, and other tasks, are read, assigned and managed. It depends on no other domain module and is marked subdomain `generic`.

## Key parts

- **Manifest and wiring** (`module.ts`, `index.ts`, `routes.ts`, `response-schemas.ts`): `module.ts` registers the routes, nav entries, locale loaders, response schemas, a privacy-page slot contribution and a setup hook with the app's module registry. `routes.ts` defines the public contact route, the staff inbox, the task detail page and an optional "Helpdesk" route. That route exists only when a helpdesk URL is configured. `response-schemas.ts` supplies the response-envelope schemas for the tasks endpoints. `index.ts` is the barrel that sibling modules import from.
- **Views** (`views/`):
  - `Contact.vue` is the public form.
  - `TaskInbox.vue` is the staff list, with a filter form, sort and page-size selects, a pager, and per-row status actions that the server allows the viewer.
  - `TaskDetail.vue` shows one task, its status actions, the staff note thread and earlier tasks about the same record.
- **State and validation** (`store.ts`, `schemas.ts`, `enums.ts`): `useTasksStore` handles the public contact submit and the staff inbox. The inbox is built on the toolkit's `useStructureCrudApi`. `schemas.ts` holds the Zod schema for the contact form, with length caps taken from the generated API contract. `enums.ts` re-exports the generated API enums so `.vue` files can use them without importing `@api` directly.
- **Task presentation helpers** (`task-kind.ts`, `task-ref.ts`, `composables/use-task-badge.ts`):
  - `task-kind.ts` maps a task kind to its i18n key. It falls back to a generic "Task" label for kinds the client doesn't know.
  - `task-ref.ts` returns the short reference, which is the last eight characters of the id. It matches the `[#ref]` in support mailbox subjects.
  - `use-task-badge.ts` supplies the inbox nav badge count: unassigned tasks plus the viewer's own. It reads `GET /tasks/summary`.
- **Extension points** (`record-routes.ts`, `helpdesk.ts`, `components/TasksPrivacyItem.vue`):
  - `record-routes.ts` is a registry that maps a task link type to the route name of the staff page for that record.
  - `helpdesk.ts` reads the Zammad helpdesk URL.
  - `TasksPrivacyItem.vue` adds this module's entry to the privacy page's `privacy-sections` slot.
- **Tests** (`tests/`): Vitest specs cover the views, store, schemas, routes' access metadata, the record-route registry, the badge, the task kind and the helpdesk URL. Cypress specs in `tests/e2e/` cover the end-to-end flow, a11y, visual regression, roles, resilience and table actions. They sit inside the module so deleting the module also deletes its coverage.

## How it connects

- **`src/modules/account/`**: `record-routes.spec.ts` checks that the tasks module's `setup` registers the account page as a record route. Other modules can register their own link types in the same way, so `tasks` can link to records without knowing which modules exist.
- **`src/modules/` (the module registry)**: `module.ts` registers the module's routes, navigation, locales, schemas and privacy slot contribution. The privacy slot is `privacy-sections`.
- **`src/infrastructure/`**: the store runs on the shared toolkit, the generated API client (`@api`) and the HTTP layer with its response-schema validation. Shared test helpers such as `sweepA11y`, `sweepVisual` and `actionTable` also come from the shared test setup.
- **Repository root and `scripts/audit/`**: these are listed as graph connections, but the supplied material doesn't say how.

## Where to start

- `module.ts`, for the module's full surface: routes, nav, slots and setup.
- `store.ts`, for how the contact submit and the staff inbox reach the API. Then read `views/TaskInbox.vue` and `views/Contact.vue` to see how the store is used.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_tasks["src/modules/tasks/"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules["src/modules/<br/>125 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_tasks --- m_scripts_audit
    m_src_modules_tasks --- m_src_infrastructure
    m_src_modules_tasks --- m_src_modules
    m_src_modules_tasks --- m_src_modules_account
    style m_src_modules_tasks stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_account|src/modules/account/]]

## Files
- `src/modules/tasks/components/TasksPrivacyItem.vue` — A small Vue component that adds the `tasks` module's entry to the red box on the privacy page. That entry covers the copies kept of contact-form messages. It is contributed to the `privacy-sections` slot as one list item, so a build without `tasks` lists none of it. It only describes the text the operator must write. It does not contain the legal text itself.
- `src/modules/tasks/composables/use-task-badge.ts` — Provides the count shown on the inbox's nav entry: tasks waiting for someone (unassigned) plus tasks held by the signed-in person. It reads `GET /tasks/summary` when a person who may read tasks appears, and again whenever a task notice reaches the bell, so the number stays current without polling.
- `src/modules/tasks/enums.ts` — Re-exports the runtime enum constants from the generated API (`@api`) for the tasks module. Its module comment says a `.vue` file may not import `@api` directly, so templates that branch on these values get them through this file. The vocabulary covers the task inbox's status, category, kind and source filters.
- `src/modules/tasks/helpdesk.ts` — Exposes the helpdesk (Zammad) address for the tasks module. It is the one deployment value the module reads from the container. Staff sign in to the helpdesk through the "Helpdesk" entry, and this file supplies that entry's target URL.
- `src/modules/tasks/index.ts` — Public barrel for the `tasks` module. It re-exports everything the module offers to sibling modules, so siblings import from one entry point instead of reaching into internal files or copying logic.
- `src/modules/tasks/module.ts` — Module manifest for the `tasks` module. It registers the module's routes, navigation entries, response schemas, locale loaders, a privacy-page slot contribution and a setup hook with the app's module registry. The module provides a public contact form and a staff-only tasks inbox. It depends on no other domain module and is marked subdomain `generic`.
- `src/modules/tasks/record-routes.ts` — Holds the registry that maps a task link type (for example `user`) to the route name of the staff page that shows that record. The `tasks` module owns the registry. Other modules register their own record types from their `setup`, so `tasks` can link records without knowing which modules exist.
- `src/modules/tasks/response-schemas.ts` — Declares the response-schema rows for the `tasks` backend module. These are the entries that the generated route table, derived from `openapi.yaml`'s `x-module` stamps, attributes to `tasks`. They give the HTTP layer response-envelope schemas to validate every tasks endpoint this module calls.
- `src/modules/tasks/routes.ts` — Defines the route table for the tasks module. It covers the public contact form, the staff task inbox, the single-task detail page, and an optional "Helpdesk" route. The helpdesk route exists only when the deployment configures a helpdesk URL.
- `src/modules/tasks/schemas.ts` — Defines the Zod validation schema for the public contact form (`CreateContactTaskRequest`). Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time. Length caps come from the generated API contract constants in `@api/schemas`.
- `src/modules/tasks/store.ts` — Pinia store (`useTasksStore`) for the tasks module. It serves two audiences: the public contact-form submit, and the staff inbox (search, detail page, status changes, notes, badge counts). The inbox is built on the toolkit's `useStructureCrudApi`, like the users, products and orders stores.
- `src/modules/tasks/task-kind.ts` — Maps a task kind sent by the server to its translation key. The kind is an open enum, so a newer backend may send a kind this client doesn't know. Such a kind falls back to the generic "Task" label (`task-kind.unknown`), as the notification bell does.
- `src/modules/tasks/task-ref.ts` — Provides the short, human-readable reference of a task: the last eight characters of its id. This is the same `[#ref]` the support mailbox's mails carry in their subject, so staff can match a mailbox thread to its task.
- `src/modules/tasks/tests/contact-view.spec.ts` — Vitest spec that mounts the real `Contact.vue` page and checks how it turns the visitor's URL and input into a `submitContact` call. It covers pre-filling from an order page's link, ignoring unknown categories, omitting untouched fields, the support-address and privacy lines, the post-send notification, and the human-check token header. `submitContact` is spied at the tasks store, so no submit request is made.
- `src/modules/tasks/tests/detail-view.spec.ts` — Vitest spec that mounts the real `TaskDetail` page against the shared MSW server and checks what it renders and which writes it sends. It covers the task reference, record link, unknown task kinds, "take" assignment, notes, the audit-log "History" link, and touch-sized buttons.
- `src/modules/tasks/tests/e2e/a11y.cy.ts` — Cypress accessibility sweep for the tasks module. It declares the module's routes and passes them to the shared `sweepA11y` helper, once for the public surface and once for the admin surface. The list is co-located with the module so that deleting the module also deletes its a11y coverage. A central list would be left naming routes the app no longer serves.
- `src/modules/tasks/tests/e2e/actions.cy.ts` — Cypress end-to-end spec for the tasks page (the admin inbox of messages). It declares scenarios for the shared `actionTable` runner. They cover a failed row delete, which should keep the row listed and show an error alert, and the empty-inbox state.
- `src/modules/tasks/tests/e2e/resilience.cy.ts` — Cypress spec covering the Tasks module's share of the shell's central resilience sweep (`tests/e2e/specs/resilience.cy.ts`). It checks that the public contact form and the staff inbox render, log nothing unexpected, and fit the viewport, whatever the inbox holds. Like the central file, it names no specific value.
- `src/modules/tasks/tests/e2e/roles.cy.ts` — A Cypress end-to-end spec that checks who may open the tasks page. Each persona walks the listed pages and buttons, and the browser's behavior must match that persona's own rules. It sits inside the tasks module, so deleting the module also deletes its role sweep. The file holds only the case list. The sweep logic lives in a shared helper.
- `src/modules/tasks/tests/e2e/tasks.cy.ts` — Cypress end-to-end spec for the tasks module. It drives the real app the way a visitor and then an admin would. A message is submitted through the public contact form, then read back and managed on the admin tasks page. The demo profile seeds no tasks, so the contact form itself creates the fixture for each test.
- `src/modules/tasks/tests/e2e/tasks.visual.cy.ts` — Cypress visual-regression spec for the tasks module. It declares the module's list of routes to screenshot and hands them to the shared `sweepVisual` helper, which does the actual capture and comparison.
- `src/modules/tasks/tests/helpdesk.spec.ts` — Vitest unit tests for `readZammadUrl` in `src/modules/tasks/helpdesk.ts`. They pin down how the Zammad helpdesk URL is resolved from a runtime (container) config and a build-time env var.
- `src/modules/tasks/tests/inbox-view.spec.ts` — Vitest spec that mounts the real `TaskInbox` view against the shared MSW server. The store, generated client and interceptors are real, and only the HTTP wire is faked. It checks that address filters reach the search body, that typed filters are sent on submit, that "take" assigns the task to the viewer, and how the list renders and fails.
- `src/modules/tasks/tests/record-routes.spec.ts` — Vitest spec for the record-route registry in `../record-routes`. It checks how link types are looked up and registered, and that the tasks module's `setup` registers the account page.
- `src/modules/tasks/tests/routes.spec.ts` — Vitest spec that pins the `meta.access` and `meta.can` of every route in the tasks module against a hard-coded table. A route that silently loses its `meta.access` would keep rendering and simply be open. In this module the access split is the point: the contact form is deliberately public, and the inbox and detail pages are not. The file also tests the conditionally registered `Helpdesk` route.
- `src/modules/tasks/tests/schemas.spec.ts` — Vitest spec for `contactSchema`, the validation schema behind the public contact form in `src/modules/tasks/schemas.ts`. It checks the form's field limits against the API contract, so a contract change moves the tests along with the form.
- `src/modules/tasks/tests/store.spec.ts` — Vitest spec for the tasks Pinia store (`useTasksStore`). The transport is mocked like the wishlist's spec: `orvalMutator` is replaced by a router keyed on `METHOD /url`, so the generated API client and the real store both run. It pins three behaviours: the inbox reads pages through `POST /tasks/search` (never the browser-cached `GET`), `pageTotal` comes from the server's own count, and a write patches or evicts the cached row.
- `src/modules/tasks/tests/task-badge.spec.ts` — Vitest spec for the inbox navigation badge (`src/modules/tasks/composables/use-task-badge.ts`) in the tasks module. It checks that the badge reads `GET /tasks/summary` for a person who may read tasks and shows unassigned plus mine. It also checks that the badge refreshes when a task notice reaches the notification bell, and that it clears when the person lacks permission or signs out.
- `src/modules/tasks/tests/task-kind.spec.ts` — Vitest spec for `taskKindKey`. It checks three things. A known task kind maps to its own i18n key. An unrecognized kind falls back to a generic "unknown" key. The generic word exists in every locale file.
- `src/modules/tasks/views/Contact.vue` — The public contact form (`ContactPage`). It requires no login, so it serves visitors who cannot log in. Submissions go through the tasks store, and the admin reads them on the tasks page. The form is validated against a Zod schema, and a successful submit resets it in place.
- `src/modules/tasks/views/TaskDetail.vue` — The staff-facing detail page for a single task. It shows the task's subject, kind, reference, status, deadline, sender or linked record, and assignment. It also shows the status actions the server offers, the staff note thread with a composer, and a list of earlier tasks about the same record. Every action answers with the updated task, which the page swaps in rather than re-reading.
- `src/modules/tasks/views/TaskInbox.vue` — The staff task inbox page (component name `TaskInboxPage`). It connects the tasks store's paginated search to a filter form, sort and page-size selects, and a pager, like the other admin lists. Each row offers the status actions the server allows the viewer (`actions`). Rows link to a detail page, where the thread and assignment live.

---
[[target-repo_INDEX|← target-repo index]]
