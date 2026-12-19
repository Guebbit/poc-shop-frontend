---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/observability/
files: 36
updated: 2026-12-19T12:39:49.614195+00:00
---

# src/modules/observability/

## Purpose

The `observability` module covers three screens over one backend pairing. These are the platform-operator admin console (health, metrics and a platform-wide audit trail), the site's tenant-scoped audit log, and a realtime SSE playground that shows the live metrics stream. It also supplies a "who opened my data" panel for the signed-in person's profile page.

## Key parts

- **Manifest and wiring** (`module.ts`, `routes.ts`, `response-schemas.ts`, `index.ts`): `module.ts` default-exports an object that `satisfies AppModule`. It bundles routes, nav entries, the response-schema loader, locale loaders and a profile-slot contribution. `routes.ts` declares three lazy-loaded pages, each gated by `meta.access` and `meta.can`. `response-schemas.ts` holds the response-schema rows used to validate admin endpoint envelopes. `index.ts` is the public barrel that sibling modules import from.
- **Views** (`views/`): `Admin.vue` is the dashboard shell. It holds the tab state and hands `useAdminObservability` state to its tabs. `AuditLog.vue` is the tenant-scoped audit page and the per-record history view (`?target=<id>` pre-fills the filter). `RealtimePlayground.vue` shows connection status, KPI tiles and a feed of events.
- **Audit components** (`components/AdminAuditTab.vue`, `AuditMetadataDetail.vue`, `audit-target.ts`):
  - `AdminAuditTab` is a self-fetching filter, table and pager. Its `endpoint` prop lets one component serve the dashboard tab, a record's history and the site-wide page.
  - `AuditMetadataDetail` renders any entry's metadata generically, with a table for `changes`.
  - `audit-target.ts` links a target to a detail page only when an enabled module declared one through `AppModule.auditTargets`. Otherwise the target is plain text. It also shortens ids for display.
- **Overview and profile components**: `AdminOverviewTab.vue` is a stateless set of KPI cards and detail sections, driven entirely by props. `ProfileConsultations.vue` lists when staff opened the user's data, without naming the staff member.
- **Data composables** (`composables/`): `use-admin-observability.ts` wraps the health and metrics reads. `use-audit-trail.ts` fetches one page of an audit trail. `use-consultations.ts` reads `GET /account/consultations`. Failures are stored in `error` instead of rejecting.
- **Realtime** (`use-realtime-observability.ts`, `store.ts`): the composable keeps one module-level SSE connection and routes typed events into the `observability-realtime` Pinia store. The store is pure state plus setters.
- **Types and enums** (`types.ts`, `enums.ts`): `types.ts` holds view-layer types only, since contract types come from `@types`. `enums.ts` re-exports generated `@api` enums because `.vue` files may not import `@api` directly.
- **Tests** (`tests/`): Vitest specs sit next to each unit. Cypress specs under `tests/e2e/` cover a11y, visual baselines, roles, consultations and the realtime stream. They live in the module, so deleting the module deletes its coverage too.

## How it connects

- **`src/modules/account/`**: the profile page exposes a `profile-sections` slot, and this module fills it with `ProfileConsultations`. The panel reads the account endpoint `/account/consultations`.
- **`src/modules/inventory/`**: the file docs don't state this link explicitly. The documented mechanism is `AppModule.auditTargets`, which lets other modules register detail pages for audit targets. The "History" links named in `audit-target`/`audit-log-view` specs come from the target components `UserTarget.vue` and `OrderTarget.vue`, which send people to `/audit?target=...`.
- **`src/modules/` and `src/`**: the module plugs into the kernel through `@/kernel/registry` (`AppModule`). Sibling modules may import only from `index.ts`.
- **`src/infrastructure/`**: the SSE transport (`createSseClient`) and `useAsyncAction` come from here and are tested there. The module only wires them in.
- **`scripts/audit/` and the repository root**: no relationship is documented in the module's files, so none is described here.

## Where to start

- `module.ts`: shows everything the module contributes (routes, nav, slots, loaders) in one place.
- `components/AdminAuditTab.vue`, together with `composables/use-audit-trail.ts`: the most reused piece. It serves three audit surfaces, so understanding it explains most of the module.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_observability["src/modules/observability/"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src["src/<br/>22 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules["src/modules/<br/>125 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_observability --- m_scripts_audit
    m_src_modules_observability --- m_src
    m_src_modules_observability --- m_src_infrastructure
    m_src_modules_observability --- m_src_modules
    m_src_modules_observability --- m_src_modules_account
    m_src_modules_observability --- m_src_modules_inventory
    style m_src_modules_observability stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src|src/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]]

## Files
- `src/modules/observability/audit-target.ts` — Works out where an audit-log row's target should link to. If an enabled module declared a detail page for the target's type (`AppModule.auditTargets`), the row links to that record's page. Otherwise the target is shown as plain text. The file also shortens target ids so they fit in a table cell.
- `src/modules/observability/components/AdminAuditTab.vue` — A self-fetching audit-log tab: a filter form, a data table and a pager over one audit trail. The `endpoint` prop picks which of two contract-backed reads `useAuditTrail` drives. One component therefore serves the platform dashboard's audit tab, a single record's history and the site-wide audit page, without repeating the fetch and pagination wiring.
- `src/modules/observability/components/AdminOverviewTab.vue` — The Overview tab of the admin dashboard. It turns the health and metrics payloads that the parent view fetched into a row of KPI cards, plus detail sections for auth counters, module-contributed figures and system info. It holds no state of its own. Every colour and glyph mapping is a pure function of its props.
- `src/modules/observability/components/AuditMetadataDetail.vue` — Renders an audit entry's open-ended `metadata` object as a collapsible detail. Every key is shown as a label/value pair, and the `changes` object (field → `{ from, to }`) gets its own small table. It is generic and reads no action name, so a newly audited action shows its extra metadata without any change here. It renders nothing when there is no metadata to show.
- `src/modules/observability/components/ProfileConsultations.vue` — A "who opened my data" panel for the signed-in person's profile page. It lists each time staff opened a record about them: when, which kind of record, and why. It never shows which staff member did it, because the server does not send that. It fills the profile page's `profile-sections` slot and reads no store.
- `src/modules/observability/composables/use-admin-observability.ts` — Composable that wraps the admin dashboard's two read endpoints, health and metrics overview. It keeps their loading, data and error state in one place for the Admin observability overview tab. The audit trail is deliberately not handled here. `AdminAuditTab.vue` fetches it through `useAuditTrail`, so that component can be reused for a record's history and the site-wide audit page.
- `src/modules/observability/composables/use-audit-trail.ts` — A self-contained composable that fetches one page of an audit trail for `AdminAuditTab.vue`. It reads either the platform-wide or the tenant-scoped trail, depending on an `endpoint` argument. The dashboard audit tab, a record's own history and the site-wide audit page can then share one set of pagination and error handling.
- `src/modules/observability/composables/use-consultations.ts` — A Vue composable that backs the profile card listing when staff opened the signed-in person's data, newest first (`GET /account/consultations`). It follows the same shape as `use-audit-trail.ts`: a failed read is stored in `error` instead of rejecting. A dead endpoint therefore shows a message on the card and doesn't blank the profile.
- `src/modules/observability/enums.ts` — Re-exports the runtime enum constants that the observability module's templates branch on, taken from the generated API (`@api`). A `.vue` file may not import `@api` directly, so the enums are surfaced through this plain TS file. For the audit trail, the enum is the outcome filter, which is closed to its set in the URL.
- `src/modules/observability/index.ts` — Public barrel for the observability module. It re-exports everything a sibling module is allowed to import, so other modules depend on this single entry point and not on internal paths. Unused exports are allowed on purpose. The file's header says an unused export costs nothing, while a missing one makes the next author copy the logic.
- `src/modules/observability/module.ts` — Module manifest for the `observability` domain. It default-exports an object that `satisfies AppModule` from `@/kernel/registry`. The object bundles the domain's routes, nav entries, response-schema loader, locale loaders and a profile-page slot contribution, and the kernel registry uses it to wire the module in. The module covers three screens over one backend pairing: the admin observability console, the site audit trail, and the realtime SSE playground.
- `src/modules/observability/response-schemas.ts` — Declares the response-schema rows for the `observability` backend module. These are the operations that a generated route table, built from `openapi.yaml`'s `x-module` stamps, attributes to `observability`. The rows are used to validate admin endpoint response envelopes.
- `src/modules/observability/routes.ts` — Route table for the observability domain. It declares three lazy-loaded pages: the platform-operator console (admin), the site's tenant-scoped audit log, and the realtime SSE playground over the same metrics stream. Each route is gated by `meta.access` and `meta.can`, and its view bundle loads only when a permitted visitor navigates to it.
- `src/modules/observability/store.ts` — Pinia store (`observability-realtime`) holding the live SSE state for the observability dashboard: connection status, the latest snapshot and update payloads (kept separately), the latest heartbeat timestamp, a capped event feed, and the last error. It is pure state plus setters. The connection itself lives in `use-realtime-observability.ts`, which calls these actions.
- `src/modules/observability/tests/admin-audit-tab.spec.ts` — Vitest spec for `AdminAuditTab.vue`, covering the self-fetching behavior that `use-audit-trail.spec.ts` does not. It checks that mounting fires the initial load, that the `target` prop reaches the request, and that the filter form's search re-fetches through the same `endpoint`. It also covers the target and flag filters, and the target column rendering.
- `src/modules/observability/tests/admin-overview-tab.spec.ts` — Vitest unit suite for `AdminOverviewTab.vue`. It covers the parts of the tab that are read directly off the health and metrics payloads, not derived from a status. These are the parked-jobs card, the Jobs and Outbox cards, the database and in-flight rows of System, the locale-formatted error-rate KPI, and the Totals card that other modules fill through `figures`. The module doc comment says other KPIs and sections are pure functions of props and are tested elsewhere.
- `src/modules/observability/tests/audit-log-view.spec.ts` — Unit spec for the `AuditLog.vue` page. It checks one behavior: the page reads `target` from its own query string and passes it straight to `AdminAuditTab`. This means a "History" link (from `UserTarget.vue` or `OrderTarget.vue`) and the plain `/audit` nav entry both land on the same page, scoped correctly. `AdminAuditTab` is stubbed here, and its fetching is covered by `admin-audit-tab.spec.ts`.
- `src/modules/observability/tests/audit-metadata-detail.spec.ts` — Vitest unit spec for the `AuditMetadataDetail.vue` component, which renders the generic "what changed" row of an audit entry. It covers how the component handles the shape of the metadata: every key shown as a label and value, and `changes` shown as a before/after table. The component reads no action name, so the spec doesn't test any particular audited action.
- `src/modules/observability/tests/audit-target.spec.ts` — Vitest spec for `auditTargetLocation` and `shortTargetId` from `src/modules/observability/audit-target.ts`. It pins down which audit targets link to a detail page: only types with a registered detail route, in a build that actually ships that route. It also pins down how target ids are shortened for display.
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
- `src/modules/observability/tests/use-audit-trail.spec.ts` — Unit tests for the `useAuditTrail` composable, which `AdminAuditTab.vue` uses to fetch all three audit surfaces. The tests pin four behaviours. They cover which contract call each `endpoint` reaches and how filters are forwarded or withheld. They also cover how the response envelope is split into rows, total and pages, and how a failed call degrades to `error` instead of rejecting.
- `src/modules/observability/tests/use-realtime-observability.spec.ts` — Unit tests for the `useRealtimeObservability` SSE composable behind the observability dashboard. The tests mock `createSseClient` instead of using a real `EventSource`. They cover the wiring: which URL is opened, which store action each event name reaches, and whether the module-level singleton is closed before a second connection replaces it. The SSE transport is tested in `tests/unit/infrastructure/create-sse-client.connection.spec.ts` and `create-sse-client.events.spec.ts`.
- `src/modules/observability/types.ts` — View-layer types for the observability domain: shapes the admin dashboard and realtime playground assemble that no single endpoint provides, plus the feed entry and connection lifecycle for the SSE stream. Contract types (e.g. `ObservabilityHealth`, `AuditEntryItem`) come from `@types` (re-exporting the generated `@api` client types) and do not belong here. This file holds only UI/composition-specific types.
- `src/modules/observability/use-realtime-observability.ts` — A Vue composable that manages a single SSE connection feeding the observability dashboard. `connect` opens the stream and routes each typed event into the realtime Pinia store. `disconnect` tears the stream down. The client is held at module level, so re-mounting a consuming component never opens a second stream.
- `src/modules/observability/views/Admin.vue` — Admin dashboard shell for the observability module. It holds the active-tab state and passes shared observability state and fetchers from `useAdminObservability` to the overview and audit tabs. The tabs render themselves from what this view gives them.
- `src/modules/observability/views/AuditLog.vue` — Route-level page for the site's own audit trail. It is available to any tenant role that holds `read:AuditLog` (`manager`, `support`, `moderator`, `admin`), unlike `Admin.vue`'s installation-wide tab, which only platform `operator`s can use. It also works as the history view for a single record: `?target=<id>` pre-fills the target filter. `AdminAuditTab` does the fetching and rendering in both cases.
- `src/modules/observability/views/RealtimePlayground.vue` — Route view (component name `RealtimePlaygroundPage`) that shows the live SSE observability stream. It displays the connection status, KPI tiles for the latest event, and a scrollable feed of received events. Each feed entry can show either a metric grid or its raw JSON.

---
[[target-repo_INDEX|← target-repo index]]
