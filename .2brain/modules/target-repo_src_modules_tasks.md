---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/tasks/
files: 32
updated: 2026-12-14T15:20:16.193791+00:00
---

# src/modules/tasks/

## Purpose

The `tasks` module provides a public contact form and a staff task inbox. A visitor submits a message through the form, and staff read, assign and manage it as a task on admin pages. It declares no dependencies on other modules and registers everything with the app's module registry through its manifest.

## Key parts

- **Manifest and routing** (`module.ts`, `routes.ts`, `response-schemas.ts`): `module.ts` registers routes, navigation entries, response schemas, the privacy-page slot contribution and locale loaders. `routes.ts` defines the public contact form, the staff inbox, the task detail page and an optional "Helpdesk" route. `response-schemas.ts` gives the HTTP layer envelope schemas for the tasks endpoints.
- **Views** (`views/Contact.vue`, `views/TaskInbox.vue`, `views/TaskDetail.vue`):
  - `Contact.vue` is the login-free contact form, validated with a Zod schema.
  - `TaskInbox.vue` is the paginated, filterable staff list. Each row offers the status actions the server allows the viewer.
  - `TaskDetail.vue` shows one task with its status actions, staff notes, assignment and earlier tasks about the same record.
- **State and validation** (`store.ts`, `schemas.ts`): `useTasksStore` serves both the contact submit and the inbox, which is built on the toolkit's `useStructureCrudApi`. `schemas.ts` holds `contactSchema`, with length caps taken from the generated API contract.
- **Helpers** (`task-kind.ts`, `task-ref.ts`, `enums.ts`, `helpdesk.ts`):
  - `task-kind.ts` maps server task kinds to translation keys and falls back to a generic label for unknown kinds.
  - `task-ref.ts` gives the short reference, the last eight characters of the id, that also appears in support-mailbox subjects.
  - `enums.ts` re-exports the generated API enums so `.vue` files can use them without importing `@api` directly.
  - `helpdesk.ts` reads the optional Zammad helpdesk URL from the container. Without it there is no helpdesk entry.
- **Cross-module hooks** (`record-routes.ts`, `composables/use-task-badge.ts`, `components/TasksPrivacyItem.vue`):
  - `record-routes.ts` is a registry mapping a task link type to a staff page route. Other modules register their own types from their `setup`.
  - `use-task-badge.ts` supplies the inbox nav badge count (unassigned plus mine) from `GET /tasks/summary`. It refreshes when a task notice reaches the bell.
  - `TasksPrivacyItem.vue` is the module's list item on the privacy page, via the `privacy-sections` slot.
- **Public API** (`index.ts`): the barrel that sibling modules import from.
- **Tests** (`tests/`): Vitest specs cover views, store, schemas, routes access rules, the badge, task kinds, helpdesk URL resolution and the record-route registry. Cypress specs in `tests/e2e/` cover accessibility, actions, resilience, roles, the main flow and visual regression. They sit inside the module so that removing it removes its coverage.

## How it connects

- **`src/infrastructure/` and the repository root**: the module relies on shared plumbing. This includes the generated API client and schemas (`@api`), the toolkit's `useStructureCrudApi`, the HTTP layer, and the shared e2e helpers (`sweepA11y`, `sweepVisual`, `actionTable`). The helpdesk URL comes from the deployment's runtime container config or a build-time env var.
- **`src/modules/`**: the module plugs into the app's module registry and contributes to the `privacy-sections` slot. It exposes `record-routes.ts` so other modules can register link types. The record-route spec checks that the tasks module's own `setup` registers the account page.
- **`src/modules/account/`**: the dependency graph links the two, and the evidence shows this as the account page registered as a record route. The manifest itself declares no module dependencies.

## Where to start

- `module.ts`: shows everything the module contributes, so it is the best map of the rest.
- `store.ts`: the store behind both the contact form and the inbox. Read it next, then `views/TaskInbox.vue`.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_tasks["src/modules/tasks/"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules["src/modules/<br/>108 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_tasks --- m_src_infrastructure
    m_src_modules_tasks --- m_src_modules
    m_src_modules_tasks --- m_src_modules_account
    style m_src_modules_tasks stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_account|src/modules/account/]]

## Files
- `src/modules/tasks/components/TasksPrivacyItem.vue` — A small Vue component that supplies the `tasks` module's entry on the privacy page's red box: the copies kept of contact-form messages. It is contributed to the `privacy-sections` slot as a single list item, so a build without the `tasks` module shows none of it. It describes the text the operator must write. It does not contain that text.
- `src/modules/tasks/composables/use-task-badge.ts` — Provides the count shown on the inbox's nav entry: tasks waiting for someone (unassigned) plus tasks held by the signed-in person. It reads `GET /tasks/summary` when a person who may read tasks appears, and again whenever a task notice reaches the bell, so the number stays current without polling.
- `src/modules/tasks/enums.ts` — Re-exports the runtime enum constants from the generated API (`@api`) for the tasks module. Its module comment says a `.vue` file may not import `@api` directly, so templates that branch on these values get them through this file. The vocabulary covers the task inbox's status, category, kind and source filters.
- `src/modules/tasks/helpdesk.ts` — Provides the helpdesk (Zammad) address for the tasks module. It is the one deployment value the module reads from the container. The URL is the target of the staff "Helpdesk" entry. If no URL is configured, the deployment has no helpdesk and that entry does not exist.
- `src/modules/tasks/index.ts` — Public barrel for the `tasks` module. It re-exports everything the module offers to sibling modules, so siblings import from one entry point instead of reaching into internal files or copying logic.
- `src/modules/tasks/module.ts` — Module manifest for the `tasks` module. It registers the module's routes, navigation entries, response schemas, privacy-page slot contribution and locale loaders with the app's module registry. The module provides a public contact form and an admin tasks inbox. It declares no dependencies on other modules.
- `src/modules/tasks/record-routes.ts` — Holds the registry that maps a task link type (for example `user`) to the route name of the staff page that shows that record. The `tasks` module owns the registry. Other modules register their own record types from their `setup`, so `tasks` can link records without knowing which modules exist.
- `src/modules/tasks/response-schemas.ts` — Declares the response-schema rows for the `tasks` backend module. These are the entries that the generated route table, derived from `openapi.yaml`'s `x-module` stamps, attributes to `tasks`. They give the HTTP layer response-envelope schemas to validate every tasks endpoint this module calls.
- `src/modules/tasks/routes.ts` — Defines the route table for the tasks module. It covers the public contact form, the staff task inbox, the single-task detail page, and an optional "Helpdesk" route. The helpdesk route exists only when the deployment configures a helpdesk URL.
- `src/modules/tasks/schemas.ts` — Defines the Zod validation schema for the public contact form (`CreateContactTaskRequest`). Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time. Length caps come from the generated API contract constants in `@api/schemas`.
- `src/modules/tasks/store.ts` — Pinia store (`useTasksStore`) for the tasks module. It serves two audiences: the public contact-form submit, and the staff inbox (search, detail page, status changes, notes, badge counts). The inbox is built on the toolkit's `useStructureCrudApi`, like the users, products and orders stores.
- `src/modules/tasks/task-kind.ts` — Maps a task kind sent by the server to its translation key. The kind is an open enum, so a newer backend may send a kind this client doesn't know. Such a kind falls back to the generic "Task" label (`task-kind.unknown`), as the notification bell does.
- `src/modules/tasks/task-ref.ts` — Provides the short reference of a task: the last eight characters of its id. This is the same `[#ref]` that the support mailbox's mails carry in their subject, so staff can match a mailbox thread to its task.
- `src/modules/tasks/tests/contact-view.spec.ts` — Vitest spec that mounts the real `Contact.vue` page and checks how it turns the visitor's URL and input into a `submitContact` call. It covers pre-filling from an order page's link, ignoring unknown categories, omitting untouched fields, the support-address and privacy lines, the post-send notification, and the human-check token header. `submitContact` is spied at the tasks store, so no submit request is made.
- `src/modules/tasks/tests/detail-view.spec.ts` — Vitest spec that mounts the real `TaskDetail` page against the shared MSW server and checks what it renders and which writes it sends. It covers the task reference, record link, unknown task kinds, "take" assignment, notes, the audit-log "History" link, and touch-sized buttons.
- `src/modules/tasks/tests/e2e/a11y.cy.ts` — Cypress accessibility sweep for the tasks module. It declares the module's routes and passes them to the shared `sweepA11y` helper, once for the public surface and once for the admin surface. The list is co-located with the module so that deleting the module also deletes its a11y coverage. A central list would be left naming routes the app no longer serves.
- `src/modules/tasks/tests/e2e/actions.cy.ts` — Cypress end-to-end spec for the tasks page (the admin inbox of messages). It declares scenarios for the shared `actionTable` runner. They cover a failed row delete, which should keep the row listed and show an error alert, and the empty-inbox state.
- `src/modules/tasks/tests/e2e/resilience.cy.ts` — Cypress spec covering the Tasks module's share of the shell's central resilience sweep (`tests/e2e/specs/resilience.cy.ts`). It checks that the public contact form and the staff inbox render, log nothing unexpected, and fit the viewport, whatever the inbox holds. Like the central file, it names no specific value.
- `src/modules/tasks/tests/e2e/roles.cy.ts` — A Cypress end-to-end spec that checks who may open the tasks page. Each persona walks the listed pages and buttons, and the browser's behavior must match that persona's own rules. It sits inside the tasks module, so deleting the module also deletes its role sweep. The file holds only the case list. The sweep logic lives in a shared helper.
- `src/modules/tasks/tests/e2e/tasks.cy.ts` — Cypress end-to-end spec for the tasks module. It drives the real app the way a visitor and then an admin would. A message is submitted through the public contact form, then read back and managed on the admin tasks page. The demo profile seeds no tasks, so the contact form itself creates the fixture for each test.
- `src/modules/tasks/tests/e2e/tasks.visual.cy.ts` — Cypress visual-regression spec for the tasks module. It declares the module's list of routes to screenshot and hands them to the shared `sweepVisual` helper, which does the actual capture and comparison.
- `src/modules/tasks/tests/helpdesk.spec.ts` — Vitest unit tests for `readZammadUrl` in `src/modules/tasks/helpdesk.ts`. They pin down how the Zammad helpdesk URL is resolved from a runtime (container) config and a build-time env var.
- `src/modules/tasks/tests/inbox-view.spec.ts` — Vitest spec that mounts the real `TaskInbox` view against the shared MSW server. It checks that address filters reach the search request body, that a typed filter is sent on submit, and that "take" assigns the task to the signed-in viewer. The store, generated client and interceptors are real, and only the network is faked.
- `src/modules/tasks/tests/record-routes.spec.ts` — Vitest spec for the record-route registry in `../record-routes`. It checks how link types are looked up and registered, and that the tasks module's `setup` registers the account page.
- `src/modules/tasks/tests/routes.spec.ts` — Vitest spec that pins the `meta.access` and `meta.can` of every route in the tasks module against a hard-coded table. A route that silently loses its `meta.access` would keep rendering and simply be open. In this module the access split is the point: the contact form is deliberately public, and the inbox and detail pages are not. The file also tests the conditionally registered `Helpdesk` route.
- `src/modules/tasks/tests/schemas.spec.ts` — Vitest spec for `contactSchema`, the validation schema behind the public contact form in `src/modules/tasks/schemas.ts`. It checks the form's field limits against the API contract, so a contract change moves the tests along with the form.
- `src/modules/tasks/tests/store.spec.ts` — Vitest spec for the tasks Pinia store (`useTasksStore`). The transport is mocked like the wishlist's spec: `orvalMutator` is replaced by a router keyed on `METHOD /url`, so the generated API client and the real store both run. It pins three behaviours: the inbox reads pages through `POST /tasks/search` (never the browser-cached `GET`), `pageTotal` comes from the server's own count, and a write patches or evicts the cached row.
- `src/modules/tasks/tests/task-badge.spec.ts` — Vitest spec for the inbox navigation badge (`src/modules/tasks/composables/use-task-badge.ts`) in the tasks module. It checks that the badge reads `GET /tasks/summary` for a person who may read tasks and shows unassigned plus mine. It also checks that the badge refreshes when a task notice reaches the notification bell, and that it clears when the person lacks permission or signs out.
- `src/modules/tasks/tests/task-kind.spec.ts` — Vitest spec for `taskKindKey`. It checks that known task kinds map to their own translation key and that unrecognized kinds fall back to a generic key. It also checks that the generic key has a translation in every locale.
- `src/modules/tasks/views/Contact.vue` — The public contact form (`ContactPage`). It requires no login, so it serves visitors who cannot log in. Submissions go through the tasks store, and the admin reads them on the tasks page. The form is validated against a Zod schema, and a successful submit resets it in place.
- `src/modules/tasks/views/TaskDetail.vue` — The staff-facing detail page for a single task. It shows the task's subject, kind, reference, status, deadline, sender or linked record, and assignment. It also shows the status actions the server offers, the staff note thread with a composer, and a list of earlier tasks about the same record. Every action answers with the updated task, which the page swaps in rather than re-reading.
- `src/modules/tasks/views/TaskInbox.vue` — The staff task inbox page (component name `TaskInboxPage`). It connects the tasks store's paginated search to a filter form, sort and page-size selects, and a pager, like the other admin lists. Each row offers the status actions the server allows the viewer (`actions`). Rows link to a detail page, where the thread and assignment live.

---
[[target-repo_INDEX|← target-repo index]]
