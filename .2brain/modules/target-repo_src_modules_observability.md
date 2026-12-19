---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/observability/
files: 36
<<<<<<< HEAD
updated: 2026-12-14T15:19:05.313122+00:00
=======
updated: 2026-12-19T06:54:31.044827+00:00
>>>>>>> core
---

# src/modules/observability/

## Purpose

<<<<<<< HEAD
The observability module covers three things: an admin ops console for platform operators (service health, KPIs, the platform audit log), a tenant-scoped audit trail for the site, and a realtime SSE playground over the metrics stream. It also supplies the "who opened my data" panel for a signed-in person's profile page.

## Key parts

- **Manifest and wiring** (`module.ts`, `routes.ts`, `response-schemas.ts`, `index.ts`): `module.ts` default-exports the `AppModule` that registers routes, nav entries, the response-schema loader, locale loaders and one UI slot contribution. `routes.ts` declares three lazy-loaded pages, each gated by `meta.access` and `meta.can`. `response-schemas.ts` holds the response-validation rows for the backend `observability` module. `index.ts` is the public barrel that sibling modules import from.
- **Views** (`views/`):
  - `Admin.vue` is the dashboard shell. It holds the tab state and hands state and fetchers from `useAdminObservability` to the tabs.
  - `AuditLog.vue` is the site's audit page. `?target=<id>` pre-fills the target filter, so it doubles as a single record's history.
  - `RealtimePlayground.vue` shows connection status, KPI tiles and a feed of live events.
- **Audit components** (`components/AdminAuditTab.vue`, `AuditMetadataDetail.vue`, `audit-target.ts`):
  - `AdminAuditTab` is a self-fetching filter form, table and pager. Its `endpoint` prop selects the platform or tenant-scoped trail, so one component serves the dashboard tab, a record's history and the site-wide page.
  - `AuditMetadataDetail` renders an entry's generic `metadata`, with a before/after table for `changes`.
  - `audit-target.ts` links a row's target to a detail page when an enabled module declared one via `AppModule.auditTargets`. Otherwise the target is plain text. It also shortens target ids.
- **Overview and profile components**: `AdminOverviewTab.vue` is stateless and renders KPI cards and status from already-fetched health and metrics props. `ProfileConsultations.vue` fills the profile page's `profile-sections` slot and shows when, and why, staff opened the person's data. It never shows which staff member did it.
- **Data composables** (`composables/`): `use-admin-observability.ts` wraps the health and metrics endpoints. `use-audit-trail.ts` fetches one page of an audit trail. `use-consultations.ts` reads `GET /account/consultations` and stores a failure in `error` instead of rejecting.
- **Realtime** (`use-realtime-observability.ts`, `store.ts`): the composable keeps one module-level SSE client and routes each typed event into the `observability-realtime` Pinia store. The store is pure state plus setters: status, latest snapshot and update, heartbeat, a capped event feed and the last error.
- **Types and enums** (`types.ts`, `enums.ts`): `types.ts` holds view-layer types only; contract types come from `@types`. `enums.ts` re-exports runtime enums from `@api`, because `.vue` files can't import `@api` directly.
- **Tests** (`tests/`): Vitest specs sit beside each part. `routes.spec.ts` asserts the access metadata with literal expected values. `tests/e2e/` holds Cypress specs for a11y, visual regression, roles, consultations and the realtime stream. They live in the module so deleting it also deletes its coverage.

## How it connects

- **`src/infrastructure/`**: the composables use shared infrastructure for fetching and SSE. `use-realtime-observability.ts` calls `createSseClient`, and loading/error handling is delegated to `useAsyncAction`. Their transport and error behaviour is tested there, not here.
- **`src/modules/` (kernel and registry)**: `module.ts` registers with the kernel's module registry. `audit-target.ts` consults other enabled modules' `AppModule.auditTargets` declarations to decide where target links go.
- **`src/modules/account/`**: `ProfileConsultations.vue` plugs into the profile page's `profile-sections` slot and reads `GET /account/consultations`.
- **`src/modules/inventory/`**: the evidence doesn't describe a specific link. The module graph lists it, but `audit-target.ts` resolves links only through the generic `auditTargets` mechanism.
- **Sibling target pages**: the "History" links from `UserTarget.vue` and `OrderTarget.vue` point at `AuditLog.vue` with `?target=`.

## Where to start

- `module.ts`: shows everything the module contributes (routes, nav, slot, loaders) in one place.
- `components/AdminAuditTab.vue` together with `composables/use-audit-trail.ts`: this is the reusable core behind all three audit surfaces.
=======
The observability module covers the app's operational and audit visibility. It has three authenticated pages: a platform-operator admin console (health, KPIs, platform audit log), the site's own audit trail, and a realtime SSE playground that streams metrics. It also supplies the "Who opened my data" panel on the profile page. It is a self-registering `AppModule`, so its routes, nav entries, locales and response validation live in this directory.

## Key parts

- **Manifest and wiring**
  - `module.ts` default-exports the `AppModule` manifest. It registers routes, nav entries, response-schema validation, locale loaders, dev-only blocks, and a slot contribution to `account`.
  - `routes.ts` defines three lazy-loaded routes gated by `meta.access`/`meta.can`.
  - `response-schemas.ts` collects the `observability` operations from the generated route table.
  - `index.ts` is the public barrel for sibling modules.
- **Views** (`views/`)
  - `Admin.vue` is the dashboard shell. It owns the active tab and passes health and metrics state to the overview tab.
  - `AuditLog.vue` is the site audit page. It reads `?target=` from the query string to scope a single record's history.
  - `RealtimePlayground.vue` shows connection controls, KPI tiles and a feed of live events.
- **Audit trail**
  - `components/AdminAuditTab.vue` is a self-fetching filter form, table and pager. Its `endpoint` prop selects which of two contract-backed reads it uses, so one component serves the dashboard tab, a record's history and the site-wide page.
  - `composables/use-audit-trail.ts` fetches one page of the trail for that component.
  - `components/AuditMetadataDetail.vue` shows an entry's metadata generically, with `changes` as a before/after table.
  - `audit-target.ts` turns `targetType`/`targetId` into a detail-page router location and a shortened id. A location is produced only when an enabled module declared the target through `AppModule.auditTargets`.
- **Admin dashboard data**
  - `composables/use-admin-observability.ts` wraps the health and metrics-overview endpoints. Each panel keeps its own error, so one failing endpoint doesn't block the other.
  - `components/AdminOverviewTab.vue` is stateless. It renders the KPI cards, status dots and detail sections from props.
- **Realtime stream**
  - `use-realtime-observability.ts` holds one module-level SSE connection and routes each event into the store.
  - `store.ts` is a Pinia store of pure state: connection status, latest payloads and a capped event feed.
- **Profile consultations**
  - `components/ProfileConsultations.vue` and `composables/use-consultations.ts` list when staff opened the signed-in person's records. They read `GET /account/consultations`, and the staff member is never shown.
- **Shared types and enums**
  - `types.ts` holds view-layer types: KPI card, audit filter form, SSE feed entry and connection lifecycle. Contract types come from `@types`.
  - `enums.ts` re-exports runtime enums from `@api`, because `.vue` files can't import `@api` directly.
- **Tests** (`tests/`)
  - Vitest specs sit beside each component, composable, route table and the store.
  - `tests/e2e/` holds Cypress specs for a11y, visual regression, roles, realtime and consultations. They live in the module so they are removed with it.

## How it connects

- **`src/modules/account/`**: `module.ts` contributes a slot to `account`, and `ProfileConsultations.vue` fills the profile page's `profile-sections` slot. Its `use-consultations.ts` calls the account endpoint `GET /account/consultations`. The `UserTarget.vue` "History" link points into the audit page with `?target=`.
- **`src/infrastructure/utils/`**: Composables rely on shared infrastructure. `useAsyncAction` handles loading and error state, and `createSseClient` provides the SSE transport. Their own tests live under `tests/unit/infrastructure/`.
- **`src/` and the repository root**: The module depends on `@api` (generated client), `@types`, the kernel's `AppModule` contract, and the shared Cypress sweep helpers (a11y, `sweepVisual`). `response-schemas.ts` derives its rows from the generated route table, which comes from `openapi.yaml`'s `x-module` stamps.
- **`scripts/mutation/`**: The dependency graph lists it, but the evidence here doesn't show how it is used.

## Where to start

- `module.ts`: shows everything the module registers in one place.
- `views/Admin.vue` and `components/AdminAuditTab.vue`: the main screens, and the reuse pattern behind the audit pages.
>>>>>>> core

## Connected modules
```mermaid
flowchart LR
    m_src_modules_observability["src/modules/observability/"]
<<<<<<< HEAD
    m_src["src/<br/>22 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules["src/modules/<br/>108 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
=======
    m_scripts_mutation["scripts/mutation/<br/>10 files"]
    m_src["src/<br/>28 files"]
    m_src_infrastructure_utils["src/infrastructure/utils/<br/>20 files"]
    m_src_modules_account["src/modules/account/<br/>99 files"]
    m_src_modules_observability --- m_scripts_mutation
>>>>>>> core
    m_src_modules_observability --- m_src
    m_src_modules_observability --- m_src_infrastructure
    m_src_modules_observability --- m_src_modules
    m_src_modules_observability --- m_src_modules_account
    m_src_modules_observability --- m_src_modules_inventory
    style m_src_modules_observability stroke-width:3px
```

<<<<<<< HEAD
[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]]

## Files
- `src/modules/observability/audit-target.ts` — Works out where an audit-log row's target should link to. If an enabled module declared a detail page for the target's type (`AppModule.auditTargets`), the row links to that record's page. Otherwise the target is shown as plain text. The file also shortens target ids so they fit in a table cell.
- `src/modules/observability/components/AdminAuditTab.vue` — A self-fetching audit-log tab: a filter form, a data table and a pager over one audit trail. The `endpoint` prop picks which of two contract-backed reads `useAuditTrail` drives. One component therefore serves the platform dashboard's audit tab, a single record's history and the site-wide audit page, without repeating the fetch and pagination wiring.
- `src/modules/observability/components/AdminOverviewTab.vue` — The Overview tab of the admin dashboard. It takes the health and metrics payloads that the parent view has already fetched and turns them into KPI cards, status dots, and definition lists. The tab holds no state of its own. Every colour, glyph, and value mapping is a pure function of its props.
- `src/modules/observability/components/AuditMetadataDetail.vue` — Renders an audit entry's open-ended `metadata` object as a collapsible detail. Every key is shown as a label/value pair, and the `changes` object (field → `{ from, to }`) gets its own small table. It is generic and reads no action name, so a newly audited action shows its extra metadata without any change here. It renders nothing when there is no metadata to show.
- `src/modules/observability/components/ProfileConsultations.vue` — A "who opened my data" panel for the signed-in person's profile page. It lists each time staff opened a record about them: when, which kind of record, and why. It never shows which staff member did it, because the server does not send that. It fills the profile page's `profile-sections` slot and reads no store.
- `src/modules/observability/composables/use-admin-observability.ts` — Composable that wraps the admin dashboard's two read endpoints, health and metrics overview. It keeps their loading, data and error state in one place for the Admin observability overview tab. The audit trail is deliberately not handled here. `AdminAuditTab.vue` fetches it through `useAuditTrail`, so that component can be reused for a record's history and the site-wide audit page.
- `src/modules/observability/composables/use-audit-trail.ts` — A self-contained composable that fetches one page of an audit trail for `AdminAuditTab.vue`. It reads either the platform-wide or the tenant-scoped trail, depending on an `endpoint` argument. The dashboard audit tab, a record's own history and the site-wide audit page can then share one set of pagination and error handling.
- `src/modules/observability/composables/use-consultations.ts` — A Vue composable that backs the profile card showing when staff opened the signed-in person's data. It reads one page of consultations, newest first, from `GET /account/consultations`. It follows the same shape as `use-audit-trail.ts`. A failed request is stored in `error` and does not reject, so a dead endpoint shows a line on the card and the profile still renders.
- `src/modules/observability/enums.ts` — Re-exports the runtime enum constants that the observability module's templates branch on, taken from the generated API (`@api`). A `.vue` file may not import `@api` directly, so the enums are surfaced through this plain TS file. For the audit trail, the enum is the outcome filter, which is closed to its set in the URL.
- `src/modules/observability/index.ts` — Public barrel for the observability module. It re-exports everything a sibling module is allowed to import, so other modules depend on this single entry point and not on internal paths. Unused exports are allowed on purpose. The file's header says an unused export costs nothing, while a missing one makes the next author copy the logic.
- `src/modules/observability/module.ts` — Module manifest for the observability domain. It default-exports an `AppModule` object that registers this module with the kernel's registry. The object holds the module's routes, nav entries, response-schema loader, locale loaders and one UI slot contribution. It covers an admin ops console (service health, KPIs, the platform's audit log), the site's audit trail, and a realtime SSE playground.
- `src/modules/observability/response-schemas.ts` — Declares the response-schema rows for the `observability` backend module. These are the operations that a generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to `observability`. The rows are used to validate admin endpoint response envelopes.
- `src/modules/observability/routes.ts` — Route table for the observability domain. It declares three lazy-loaded pages: the platform-operator console (admin), the site's tenant-scoped audit log, and the realtime SSE playground over the same metrics stream. Each route is gated by `meta.access` and `meta.can`, and its view bundle loads only when a permitted visitor navigates to it.
- `src/modules/observability/store.ts` — Pinia store (`observability-realtime`) holding the live SSE state for the observability dashboard: connection status, the latest snapshot and update payloads (kept separately), the latest heartbeat timestamp, a capped event feed, and the last error. It is pure state plus setters. The connection itself lives in `use-realtime-observability.ts`, which calls these actions.
- `src/modules/observability/tests/admin-audit-tab.spec.ts` — Vitest spec for `AdminAuditTab.vue`, covering the self-fetching behavior that `use-audit-trail.spec.ts` does not. It checks that mounting fires the initial load, that the `target` prop reaches the request, and that the filter form's search re-fetches through the same `endpoint`. It also covers the target and flag filters, and the target column rendering.
- `src/modules/observability/tests/admin-overview-tab.spec.ts` — Vitest unit spec for `AdminOverviewTab.vue`. It covers only the parts of the tab that are read directly from the health and metrics payloads, not derived from a status. These are the parked-jobs card, the Jobs and Outbox cards, the database and in-flight rows in System, the locale-formatted error-rate KPI, and the Totals card filled by modules' `figures`. The module doc comment says the tab's other KPIs and sections are pure functions of props that this suite doesn't exercise.
- `src/modules/observability/tests/audit-log-view.spec.ts` — Unit test for the `AuditLog.vue` page. It checks one behavior: the page reads `target` from its own query string and passes it unchanged to `AdminAuditTab`. This means a "History" link (from `UserTarget.vue` or `OrderTarget.vue`) and the plain `/audit` nav entry both show the correctly scoped page. `AdminAuditTab` is stubbed, because its fetching is covered by `admin-audit-tab.spec.ts`.
- `src/modules/observability/tests/audit-metadata-detail.spec.ts` — Vitest unit spec for the `AuditMetadataDetail.vue` component, which renders the generic "what changed" row of an audit entry. It covers how the component handles the shape of the metadata: every key shown as a label and value, and `changes` shown as a before/after table. The component reads no action name, so the spec doesn't test any particular audited action.
- `src/modules/observability/tests/audit-target.spec.ts` — Vitest spec for `auditTargetLocation` and `shortTargetId` from `src/modules/observability/audit-target.ts`. It pins down which audit targets link to a detail page (only types that have a registered detail route, in a build that ships that route) and how target ids are shortened for display.
- `src/modules/observability/tests/e2e/a11y.cy.ts` — Cypress e2e spec that declares the accessibility coverage for the observability module's own routes. It is co-located with the module so that deleting the module also deletes its a11y coverage, rather than leaving a central list that names routes the app no longer serves. It supplies only the route list; the sweep logic lives elsewhere.
- `src/modules/observability/tests/e2e/admin.visual.cy.ts` — Cypress visual-regression spec for the observability module's own screen, the admin dashboard. It's the screen list for the `admin` suite. The sweep logic lives in a shared helper, and this file only declares which pages to photograph and what to mask. Baselines are stored in `__snapshots__/` next to the file, so deleting the module also deletes its PNGs.
- `src/modules/observability/tests/e2e/consultations.cy.ts` — Cypress end-to-end spec for the "Who opened my data" section of the profile page, run against the real API. It checks that when a staff member opens a customer's record, the customer's profile lists that visit with a purpose but without naming the staff member. It also checks that someone nobody opened sees an empty list.
- `src/modules/observability/tests/e2e/realtime.cy.ts` — Cypress end-to-end spec for the live observability stream. It exercises a real `EventSource` that authenticates with the operator's session cookie. Incoming frames are validated against the AsyncAPI contract (the e2e build sets `VITE_VALIDATE_RESPONSES` on) and rendered by the playground page. It checks that the stream shows what the server actually sent, not stale or replayed data.
- `src/modules/observability/tests/e2e/realtime.visual.cy.ts` — Cypress visual-regression spec for the observability module's realtime playground screen. It registers that screen with the shared `sweepVisual` runner, which visits the page and diffs a screenshot against its stored baseline.
- `src/modules/observability/tests/e2e/roles.cy.ts` — Cypress end-to-end case list for the observability module's access control. For each persona, it checks that the browser agrees with that persona's own rules about who may open the platform pages and the audit trail. It sits inside the module, so deleting the module also deletes its sweep.
- `src/modules/observability/tests/profile-consultations.spec.ts` — Vitest spec for the `ProfileConsultations` component, the profile card that shows who opened the user's data. It covers the card's main states: known record kinds, unknown kinds, an empty list, a failed load, and paging.
- `src/modules/observability/tests/routes.spec.ts` — A Vitest spec that checks every route declared by the observability module has the expected access requirement in `meta.access` and `meta.can`. A route that loses its access metadata would still render and pass other tests but be open to anyone. The expected values are therefore written out literally rather than derived from the records under test.
- `src/modules/observability/tests/store.spec.ts` — Unit tests for the actions and initial state of the realtime observability Pinia store (`useObservabilityRealtimeStore`). Each test runs against a fresh Pinia instance, so state doesn't carry over between tests.
- `src/modules/observability/tests/use-admin-observability.spec.ts` — Unit tests for the `useAdminObservability` composable behind the Admin dashboard. The two observability endpoints are mocked at `@api`. The tests check the composition: each fetcher writes only its own slice of state, and a failing endpoint shows an error message beside the panel that did answer. The audit trail is tested separately in `use-audit-trail.spec.ts`. Loading/error bookkeeping belongs to `useAsyncAction` and is tested in `tests/unit/infrastructure/utils/errors.spec.ts`. This file asserts only the fallback messages the composable configures.
- `src/modules/observability/tests/use-audit-trail.spec.ts` — Unit tests for the `useAuditTrail` composable, which `AdminAuditTab.vue` uses for all three audit surfaces. The tests pin four behaviors:
- `src/modules/observability/tests/use-realtime-observability.spec.ts` — Unit tests for the `useRealtimeObservability` SSE composable behind the observability dashboard. The tests mock `createSseClient` instead of using a real `EventSource`. They cover the wiring: which URL is opened, which store action each event name reaches, and whether the module-level singleton is closed before a second connection replaces it. The SSE transport is tested in `tests/unit/infrastructure/create-sse-client.connection.spec.ts` and `create-sse-client.events.spec.ts`.
- `src/modules/observability/types.ts` — View-layer types for the observability domain: shapes the admin dashboard and realtime playground assemble that no single endpoint provides, plus the feed entry and connection lifecycle for the SSE stream. Contract types (e.g. `ObservabilityHealth`, `AuditEntryItem`) come from `@types` (re-exporting the generated `@api` client types) and do not belong here. This file holds only UI/composition-specific types.
- `src/modules/observability/use-realtime-observability.ts` — A Vue composable that manages a single SSE connection feeding the observability dashboard. `connect` opens the stream and routes each typed event into the realtime Pinia store. `disconnect` tears the stream down. The client is held at module level, so re-mounting a consuming component never opens a second stream.
- `src/modules/observability/views/Admin.vue` — Admin dashboard shell for the observability module. It holds the active-tab state and passes shared observability state and fetchers from `useAdminObservability` to the overview and audit tabs. The tabs render themselves from what this view gives them.
- `src/modules/observability/views/AuditLog.vue` — Route-level page for the site's own audit trail. It is available to any tenant role that holds `read:AuditLog` (`manager`, `support`, `moderator`, `admin`), unlike `Admin.vue`'s installation-wide tab, which only platform `operator`s can use. It also works as the history view for a single record: `?target=<id>` pre-fills the target filter. `AdminAuditTab` does the fetching and rendering in both cases.
- `src/modules/observability/views/RealtimePlayground.vue` — Route view (component name `RealtimePlaygroundPage`) that shows the live SSE observability stream. It displays the connection status, KPI tiles for the latest event, and a scrollable feed of received events. Each feed entry can show either a metric grid or its raw JSON.
=======
[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_mutation|scripts/mutation/]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure_utils|src/infrastructure/utils/]] · [[target-repo_src_modules_account|src/modules/account/]]

## Files
- `src/modules/observability/audit-target.ts` — Decides how an audit-log row's target is displayed and linked. It turns a row's `targetType`/`targetId` into a router location for the target record's detail page (when an enabled module declared one via `AppModule.auditTargets`) and produces a short, table-friendly form of the target id.
- `src/modules/observability/components/AdminAuditTab.vue` — A self-fetching audit-log tab: a filter form, a data table and a pager over one audit trail. The `endpoint` prop picks which of two contract-backed reads `useAuditTrail` drives, so the same component serves the platform dashboard's audit tab, a single record's history and the site-wide audit page.
- `src/modules/observability/components/AdminOverviewTab.vue` — The Overview tab of the admin dashboard. It turns the health and metrics payloads that the parent view fetched into KPI cards, status dots and detail sections. It holds no state of its own. Every colour and glyph mapping is a pure function of the props.
- `src/modules/observability/components/AuditMetadataDetail.vue` — A collapsible detail view for an audit entry's `metadata`. It lists every metadata key with its value, and shows the special `changes` object (field → `{ from, to }`) as its own small table. It is deliberately generic: it reads no action name, so new audited actions display their extra data without changes here. It renders nothing when there is no metadata to show.
- `src/modules/observability/components/ProfileConsultations.vue` — A "who opened my data" panel for the signed-in person. It lists each time staff opened a record about them: when, which kind of record, and why. The staff member is never shown, because the server does not send it. It fills the profile page's `profile-sections` slot and reads no store.
- `src/modules/observability/composables/use-admin-observability.ts` — Composable that wraps the admin dashboard's two read endpoints: health (`GET /observability/health`) and metrics overview (`GET /observability/metrics/overview`). Each call's loading, data and error state is handled by `useAsyncAction`, so a failure ends up in that panel's own error ref instead of rejecting. This lets a partially available stack still render the panel that responded. The audit trail is deliberately excluded: `AdminAuditTab.vue` fetches it through `useAuditTrail`, so that component can be reused for a record's history and the site-wide audit page.
- `src/modules/observability/composables/use-audit-trail.ts` — A self-contained composable that fetches one page of an audit trail for `AdminAuditTab.vue`. A single `endpoint` argument selects between two contract-backed reads. As a result, the platform dashboard's audit tab, a record's own history and the site-wide audit page share the same pagination and error handling instead of each keeping a copy. It follows the pattern of `useAdminObservability`.
- `src/modules/observability/composables/use-consultations.ts` — A Vue composable that backs the profile card showing when staff opened the signed-in person's data. It reads one page of consultations, newest first, from `GET /account/consultations`. It follows the shape of `use-audit-trail.ts`. A failed read is stored in `error` and the promise does not reject, so a dead endpoint shows a message on the card and the profile still renders.
- `src/modules/observability/enums.ts` — Exposes the runtime enum constants that the observability module's templates branch on. It re-exports them one at a time from the generated API (`@api`). A `.vue` file may not import `@api` itself, so the Vue components get the enums through this file instead. The only enum it covers is the audit trail's outcome filter, which is closed to its set in the URL.
- `src/modules/observability/index.ts` — Public barrel for the observability module. It re-exports everything the module offers to sibling modules, so other code imports from one entry point instead of reaching into internal files.
- `src/modules/observability/module.ts` — Module manifest for the observability domain. It default-exports an `AppModule` object that registers the domain with the kernel: routes, nav entries, response-schema validation, locale loaders, dev-only blocks, and a slot contribution to the `account` module. It covers an admin ops console (health, KPIs, platform audit log), the site's audit trail, and a realtime SSE playground over the same metrics stream.
- `src/modules/observability/response-schemas.ts` — Declares the response-schema rows for the `observability` backend module. It collects every operation that the generated route table attributes to `observability` (the table is generated from `openapi.yaml`'s `x-module` stamps), so the HTTP layer can validate those response envelopes.
- `src/modules/observability/routes.ts` — Route table for the observability domain. It defines three authenticated pages: the platform-operator admin console, the site's own audit log, and a realtime SSE playground over the same metrics stream. Each route is gated by `meta.access`/`meta.can` and its view is lazy-loaded, so a bundle only loads when a visitor with the matching rule navigates there.
- `src/modules/observability/store.ts` — Pinia store holding the live state of the observability dashboard's SSE metrics stream: connection status, the latest payloads, and a capped event feed. It is pure state plus setters; the connection itself lives in `use-realtime-observability.ts`, which calls these actions.
- `src/modules/observability/tests/admin-audit-tab.spec.ts` — Vitest spec for `AdminAuditTab.vue`, the self-fetching audit-trail tab. It covers what `use-audit-trail.spec.ts` does not: mounting fires the initial load, the `target` prop reaches the request, and the filter form's search re-fetches through the same `endpoint`. It also covers the target column and correlation ids rendering.
- `src/modules/observability/tests/admin-overview-tab.spec.ts` — Vitest unit spec for `AdminOverviewTab.vue`. It covers only the parts of the tab that are read directly off the health and metrics payloads, not derived from a status. These are the parked-jobs card, the Jobs and Outbox cards, the database and in-flight rows of System, the locale-formatted error-rate KPI, and the Totals card filled by modules' `figures`. Other KPIs and sections are deliberately left to other suites.
- `src/modules/observability/tests/audit-log-view.spec.ts` — Vitest spec for the `AuditLog.vue` page. It checks one thing: the page reads `target` from its own query string and passes it directly to `AdminAuditTab`. This means a "History" link (from `UserTarget.vue`) and the plain `/audit` nav entry both land on the same page, scoped correctly. `AdminAuditTab` is stubbed here, and its own fetching is tested in `admin-audit-tab.spec.ts`.
- `src/modules/observability/tests/audit-metadata-detail.spec.ts` — Vitest unit spec for `AuditMetadataDetail.vue`, the generic "what changed" row of an audit entry. It renders every metadata key as a label/value pair and renders `changes` as a before/after table. The component reads no action name, so these tests pin the shape handling rather than any specific audited action.
- `src/modules/observability/tests/audit-target.spec.ts` — Vitest spec for `auditTargetLocation` and `shortTargetId` from `src/modules/observability/audit-target.ts`. It pins down which audit targets link to a detail page (types with a registered detail route, in a build that ships that route) and how target IDs are shortened for display.
- `src/modules/observability/tests/e2e/a11y.cy.ts` — Cypress e2e spec that lists the observability module's own routes for accessibility checking. It is co-located with the module so that removing the module also removes its a11y coverage, instead of leaving a central list that names routes the app no longer serves. The file is only the route list. The sweep logic lives elsewhere.
- `src/modules/observability/tests/e2e/admin.visual.cy.ts` — Cypress visual-regression spec for the observability module's admin screen (`/en/admin`). It is a screen list only: it declares which page to photograph and which volatile regions to mask, then hands everything to the shared sweep helper. Baseline PNGs are stored in `__snapshots__/` beside this file so they are removed together with the module.
- `src/modules/observability/tests/e2e/consultations.cy.ts` — A Cypress end-to-end spec for the "Who opened my data" section of the profile page, run against the real API. It checks that when a staff member opens a customer's record, the customer's profile lists that visit with a purpose but without identifying the staff member, and that other users see nothing.
- `src/modules/observability/tests/e2e/realtime.cy.ts` — Cypress end-to-end spec for the live observability stream. It exercises a real `EventSource` on the operator's session cookie, with frames validated against the AsyncAPI contract (the e2e build sets `VITE_VALIDATE_RESPONSES`) and rendered by the playground page at `/en/playground/realtime`. It asserts two server-chosen events: the snapshot pushed when the stream opens, and a periodic update that reflects traffic generated by the test itself.
- `src/modules/observability/tests/e2e/realtime.visual.cy.ts` — Cypress visual-regression spec for the observability module's realtime playground screen. It does not contain test logic itself. It declares the screen to the shared `sweepVisual` runner, which visits the page and diffs a screenshot against its stored baseline.
- `src/modules/observability/tests/e2e/roles.cy.ts` — Cypress end-to-end spec that checks which personas may open the observability module's pages (admin, realtime playground, audit trail). For each persona, the browser's behavior must match what that persona's own rules say. The spec is co-located with the module, so deleting the module deletes its sweep.
- `src/modules/observability/tests/profile-consultations.spec.ts` — Vitest unit spec for the `ProfileConsultations` card on the profile page, which shows "who opened my data". It covers the card's states: localized wording for known record kinds, a fallback to the server's sentence for unknown kinds, an empty state, an error state, and pagination.
- `src/modules/observability/tests/routes.spec.ts` — A Vitest spec that pins the access requirements declared by every route in the observability module (the console, the site's audit trail and the realtime playground). It guards against a route silently losing its `meta.access`, which would leave it publicly reachable while every other test keeps passing. It checks that the declarations exist; enforcement is covered by the router spec.
- `src/modules/observability/tests/store.spec.ts` — Vitest unit tests for the realtime observability Pinia store (`useObservabilityRealtimeStore`). They check each store action's effect on state, using a fresh Pinia instance for every test.
- `src/modules/observability/tests/use-admin-observability.spec.ts` — Unit tests for the `useAdminObservability` composable that backs the Admin dashboard. The two endpoints are mocked at `@api`, so the tests cover composition: each fetcher writes only its own slice of state, and a failing endpoint shows an error message while the other panel still renders. Audit-trail behaviour is covered separately in `use-audit-trail.spec.ts`. Loading/error bookkeeping belongs to `useAsyncAction` and is tested in `tests/unit/infrastructure/utils/errors.spec.ts`. This file asserts only the fallback messages the composable configures.
- `src/modules/observability/tests/use-audit-trail.spec.ts` — Vitest unit tests for the `useAuditTrail` composable. `AdminAuditTab.vue` uses it to fetch all three audit surfaces. The tests pin four behaviours:
- `src/modules/observability/tests/use-realtime-observability.spec.ts` — Unit tests for the SSE composable `useRealtimeObservability` that feeds the observability dashboard. The transport is mocked (`createSseClient`), so the tests cover only the wiring. They check which URL is opened, which store action each event name reaches, and that the module-level singleton client is closed before a second connection replaces it. The transport itself is tested elsewhere, in `tests/unit/infrastructure/create-sse-client.*.spec.ts`.
- `src/modules/observability/types.ts` — View-layer types for the observability domain. It defines the shapes that the admin dashboard and the realtime playground assemble themselves, because no single endpoint returns them. These include the KPI card, the audit filter form state, the SSE feed entry, and the SSE connection lifecycle. Contract types (`ObservabilityHealth`, `AuditEntryItem`, etc.) come from `@types`, which re-exports the generated `@api` client types. Only UI and composition-specific types belong in this file.
- `src/modules/observability/use-realtime-observability.ts` — A Vue composable that manages a single module-level Server-Sent Events (SSE) connection feeding the observability dashboard. `connect` opens the stream and routes each typed event into the observability realtime store. `disconnect` tears the stream down. Because the client lives outside the composable's closure, re-mounting a consuming component never opens a second stream.
- `src/modules/observability/views/Admin.vue` — Admin dashboard shell for the observability module. It owns which tab (overview or audit) is active and passes shared observability state from `useAdminObservability` down to the overview tab. The audit tab is rendered separately and handles its own data.
- `src/modules/observability/views/AuditLog.vue` — Route-level page for the site's own audit trail. It is reachable by any tenant role that holds `read:AuditLog` (`manager`, `support`, `moderator`, `admin`), unlike `Admin.vue`'s installation-wide tab, which is limited to platform `operator`s. It also serves as a single record's history: `?target=<id>` pre-fills the target filter. This is set by the "History" link on `UserTarget.vue` and similar target components.
- `src/modules/observability/views/RealtimePlayground.vue` — Route view (the "SSE observability" playground page) that displays live state from the realtime observability stream. It shows the connection status, connect/disconnect controls, KPI tiles for the latest event, and a scrollable feed of received events. The feed can toggle between a metric grid and raw JSON for each entry.
>>>>>>> core

---
[[target-repo_INDEX|← target-repo index]]
