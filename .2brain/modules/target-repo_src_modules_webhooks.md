---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/webhooks/
files: 38
updated: 2026-12-19T12:41:27.606793+00:00
---

# src/modules/webhooks/

## Purpose

The `webhooks` module is the staff-facing frontend for managing webhook subscriptions and reading their delivery log. Users can list, create, edit, view, pause and delete subscriptions, rotate and remove signing secrets, and inspect or replay deliveries. It is a self-contained module. `module.ts` registers its routes, nav entries, audit targets, response schemas and locale loaders with the app's module registry, and it depends on no other frontend module.

## Key parts

- **Manifest and wiring**: `module.ts` registers everything with the module registry. `routes.ts` lazy-loads each view and attaches per-action access rules. `response-schemas.ts` selects the `webhooks` operations from the generated route table so their responses can be validated. `index.ts` is the public barrel, and sibling modules should import only from it.
- **Views** (`views/`):
  - `WebhooksList.vue` is the server-sorted, paginated subscription list.
  - `WebhookCreate.vue` creates a subscription and shows its one-time secret in a modal.
  - `WebhookEdit.vue` edits only url, description and event types.
  - `WebhookTarget.vue` is the read-only detail page. It hosts the actions the record's `actions` flags allow: enable/disable, secret rotation and removal, delete.
  - `WebhookDeliveries.vue` is the delivery log, with filters and page kept in the route query so views can be bookmarked.
- **Components** (`components/`):
  - `SubscriptionStatusChip.vue` renders the status chip so the list and detail views match.
  - `WebhookDeliveriesFilters.vue` is the filter bar, table and pager. It is purely presentational and emits `search`.
- **State**:
  - `store.ts` is the `useWebhooksStore` Pinia store. It wraps two `useStructureCrudApi` instances: subscriptions with CRUD, deliveries with read and replay only. It adds hand-written actions for one-time plaintext secrets, which are returned to the caller and never cached.
  - `badge-store.ts` and `composables/use-auto-disabled-badge.ts` supply the nav badge count of auto-disabled subscriptions. The badge store is kept separate so the shell's entry chunk doesn't pull in the CRUD store and generated schemas.
- **Domain helpers** (`domain/`):
  - `subscription-status.ts` maps the server's `disabledAt`/`autoDisabledAt` fields to three states (enabled, paused by hand, auto-disabled) and converts between a state and the list filters.
  - `event-options.ts` reads the server's per-event `actions.subscribe` flag from the event catalogue to decide which event options a user can pick.
- **Forms and types**: `schemas.ts` holds the Zod subscription form schema, with i18n-thunked messages and bounds reused from `@api/schemas`. `types.ts` holds view-only types. `enums.ts` re-exports `@api` runtime enums, because `.vue` files can't import `@api` directly.
- **Tests** (`tests/`):
  - Vitest specs cover the store, schemas (rules and i18n), status and event helpers, route metadata, record targets, the badge, and the views.
  - Cypress specs in `tests/e2e/` cover the functional flow, an a11y sweep, a role sweep and failure scenarios. The shared helpers hold the logic, and these files only list the cases. They live inside the module so deleting it also deletes its coverage.

## How it connects

The dependency graph links this module to the repository root, `scripts/audit/`, `src/infrastructure/`, `src/modules/account/` and `src/modules/inventory/`. The files here don't describe the details of most of these links, so only the following are stated:

- **Module registry and infrastructure**: `module.ts` registers routes, nav entries, audit targets, response schemas and locale loaders with the app's module registry. The store relies on `useStructureCrudApi`, `orvalMutator` and the generated API (`@api`). I couldn't confirm that these live in `src/infrastructure/`.
- **Audit and notification surfaces**: `WebhookTarget.vue` links to the audit log filtered on a subscription, and only for callers who may read the audit log. The module declares its record targets through the registry, which the audit log and notification bell read.
- **Sibling modules**: `index.ts` is the only entry point they should import from. The module itself imports no other frontend module. For comparison, `WebhookDeliveriesFilters.vue` follows the same split as `src/modules/observability/components/AdminAuditTab.vue`.
- **Account and inventory**: no file here describes a direct relationship with `src/modules/account/` or `src/modules/inventory/`. The link is probably through shared infrastructure or the root. I wouldn't assume more than that.

## Where to start

- `module.ts` shows what the module registers and how it plugs into the app.
- `store.ts` is where API access and the one-time-secret handling live. Then read `views/WebhookTarget.vue` to see how record `actions` flags drive the UI.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_webhooks["src/modules/webhooks/"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_inventory["src/modules/inventory/<br/>46 files"]
    m_src_modules_webhooks --- m_scripts_audit
    m_src_modules_webhooks --- m_src_infrastructure
    m_src_modules_webhooks --- m_src_modules_account
    m_src_modules_webhooks --- m_src_modules_inventory
    style m_src_modules_webhooks stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]] · [[target-repo_src_modules_inventory|src/modules/inventory/]]

## Files
- `src/modules/webhooks/badge-store.ts` — A small Pinia store that holds only the count of auto-disabled webhook subscriptions, which the staff nav badge shows. It is separate from the CRUD store in `store.ts` because the badge accessor runs in the shell's entry chunk. The CRUD store pulls in the generated schemas and must stay in the webhooks route chunk.
- `src/modules/webhooks/components/SubscriptionStatusChip.vue` — A small Vue component that renders a webhook subscription's status as a single chip: enabled, paused by hand, or auto-disabled by the failure guard. The wording and colour are defined here so the list and detail views show the same thing.
- `src/modules/webhooks/components/WebhookDeliveriesFilters.vue` — The webhook delivery log's filter bar, table and pager in one component. It holds the filter form's local state and turns it into a `search` emit. Everything else renders from props the parent passes back in, so it never fetches data itself. It follows the same split as `src/modules/observability/components/AdminAuditTab.vue`.
- `src/modules/webhooks/composables/use-auto-disabled-badge.ts` — Provides the count shown on the webhooks nav entry's badge: the number of webhook subscriptions that the failure guard automatically disabled and that only a person can re-enable. The count comes from the subscriptions list's own total. It is only loaded for a viewer who is allowed to read subscriptions, and it refreshes on the shared badge triggers.
- `src/modules/webhooks/domain/event-options.ts` — Helpers that turn the server-provided webhook event catalogue into UI decisions. The server decides what the caller may subscribe to, through `actions.subscribe` on each catalogue entry (the caller holds the event's read rule). This file reads that flag, so no client re-derives the rule.
- `src/modules/webhooks/domain/subscription-status.ts` — Single place where a webhook subscription's three states are distinguished. The server stores `disabledAt` and `autoDisabledAt` (set only when its failure guard disabled the subscription) and derives `enabled`. This file maps those wire fields to three UI states, because "paused by hand" and "switched off after repeated failures" call for different actions from the visitor. It also converts between a status and the server's list filters.
- `src/modules/webhooks/enums.ts` — Re-exports two runtime enum constants from the generated API (`@api`) so the webhooks module's templates can branch on them. A `.vue` file may not import `@api` directly, so this file acts as the module's access point for these enums, one export at a time.
- `src/modules/webhooks/index.ts` — Public barrel for the webhooks module. It re-exports everything a sibling module is allowed to import, so consumers have one entry point and don't reach into the module's internals.
- `src/modules/webhooks/module.ts` — Module manifest for webhook subscription management. It registers the webhooks routes, navigation entries, audit targets, response schemas and locale loaders with the app's module registry. It covers subscriptions (create, rotate secret, remove) and the delivery log (read, replay). It depends on no other frontend module.
- `src/modules/webhooks/response-schemas.ts` — Declares the response-envelope schema rows for the `webhooks` backend module. It selects every operation that the generated route table attributes to `webhooks`, using the `x-module` stamps in `openapi.yaml`. Responses from those endpoints can then be validated against the generated schemas.
- `src/modules/webhooks/routes.ts` — Route table for the webhooks module. Each record pairs a path with a lazy-loaded view and the access rule the router guard checks. Permissions are per action, so a role that can only read reaches the list and detail screens but not create or edit.
- `src/modules/webhooks/schemas.ts` — Zod validation schemas for the webhook subscription form. Error messages are i18n thunks (`error: () => translate(...)`), so they resolve at parse time, not when the schema is defined. Where the API contract exposes bounds, the schemas reuse the generated constants from `@api/schemas`.
- `src/modules/webhooks/store.ts` — Pinia store (`useWebhooksStore`, id `'webhooks'`) for webhook subscriptions and their delivery log. It wraps two `useStructureCrudApi` instances (subscriptions with CRUD, deliveries with read and replay only) and adds hand-written actions for cases the generic CRUD shape doesn't cover. The main case is one-time plaintext secrets, which must not be cached.
- `src/modules/webhooks/tests/auto-disabled-badge.spec.ts` — Vitest spec for the webhooks nav badge (`src/modules/webhooks/composables/use-auto-disabled-badge.ts`). The badge is the total of the subscriptions list filtered to those the failure guard switched off. It is read passively, only for a person who may read subscriptions, and it disappears on sign-out.
- `src/modules/webhooks/tests/e2e/a11y.cy.ts` — Cypress accessibility sweep for the webhooks module. It supplies the module's route list to the shared `sweepA11y` helper and runs it as the `admin` user. The file is co-located with the module so that deleting the module also deletes its a11y coverage. `tests/cross-cutting/a11y-coverage.spec.ts` asserts that every routed module has one of these files.
- `src/modules/webhooks/tests/e2e/actions.cy.ts` — Cypress e2e spec that defines the webhooks module's failure scenarios and runs them through the shared `actionTable` runner. Each scenario has a request answered with a server fault. The spec checks that the UI shows the alert, keeps what the user typed, and works again once the stub is removed.
- `src/modules/webhooks/tests/e2e/roles.cy.ts` — Cypress end-to-end spec that checks who may open the webhook pages. Each persona visits the pages and buttons listed here, and the browser's behavior must match what that persona's own permission rules say. The file sits inside the webhooks module so that deleting the module also deletes its role sweep. It is only the case list. The logic lives in the shared helper.
- `src/modules/webhooks/tests/e2e/webhooks.cy.ts` — Cypress end-to-end spec that drives the real app to cover the admin-only webhook subscriptions module: list, create, edit, delivery log and delete. The accessibility sweep lives in a separate spec (`a11y.cy.ts`); this file covers the functional behavior.
- `src/modules/webhooks/tests/event-options.spec.ts` — Vitest unit tests for the two decisions the webhook forms take from the event catalogue: which event options a user can pick, and whether a stored filter locks the url and events fields. The tests pin the behavior of the helpers in `src/modules/webhooks/domain/event-options.ts`.
- `src/modules/webhooks/tests/record-targets.spec.ts` — A Vitest spec that checks the `webhooks` module declares the staff page for each record type it owns. It reads the declaration the way the audit log and notification bell do, through the registry, with only this module installed.
- `src/modules/webhooks/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` values declared by every route in the webhooks module. It checks the module's raw route records by name. It needs no resolved router, locale prefix, or other app code. Expected values are written out explicitly instead of derived, so a route that silently loses its access metadata (and so looks public) fails the test. It complements the router spec, which checks that enforcement is attached. This spec checks that the declarations exist.
- `src/modules/webhooks/tests/schemas-i18n.spec.ts` — Vitest spec checking that the webhooks module's Zod schema (`webhookCreateSchema`) and its locale dictionaries (the module's English and Italian JSON locale files) agree: validation messages must follow the active locale at parse time. The general mechanism (thunked Zod messages re-resolving per parse) is proven elsewhere in `tests/cross-cutting/schemas-i18n.spec.ts`. This file covers only this module's schema and keys, so it lives with the domain. It uses the real vue-i18n instance, not a mocked `t`.
- `src/modules/webhooks/tests/schemas.spec.ts` — Vitest suite for the webhook subscription form rules in `src/modules/webhooks/schemas.ts`: URL and event-type validation, plus the description length bound. The file header says the error messages are covered separately in `schemas-i18n.spec.ts`. This file only tests the rules.
- `src/modules/webhooks/tests/store.spec.ts` — Unit tests for the webhooks Pinia store (`useWebhooksStore`). They mock `orvalMutator` directly and inspect the raw requests the store's actions send, following the same shape as the users and products store tests. The tests with no equivalent elsewhere check that `createSubscription` and `createSecret` hand the one-time plaintext secret to the caller without leaving it in the store's cached state.
- `src/modules/webhooks/tests/subscription-status.spec.ts` — Vitest spec for the subscription status helpers in `src/modules/webhooks/domain/subscription-status.ts`. It pins down how a webhook subscription's three states are derived: enabled, paused by hand (`disabledAt` only), and auto-disabled by the server's failure guard (`autoDisabledAt` as well). It also pins down how those states convert to and from a list filter.
- `src/modules/webhooks/tests/webhook-create-view.spec.ts` — Vitest suite for the webhook subscription-create page (`WebhookCreate.vue`). It mounts the real view against a real memory-history router and checks four things: what the form refuses before sending, the exact payload it sends, the one-time secret reveal, and where `Done` navigates. Store calls are spied at the store. The HTTP layer under them has its own suite.
- `src/modules/webhooks/tests/webhook-deliveries-refresh.spec.ts` — Integration-style Vitest spec for the Refresh button on the webhook deliveries log page. The store caches list reads for an hour, so a plain second `search()` would never hit the API. The test checks that Refresh forces a read past the cache and shows deliveries that arrived after the first load. Only the `listWebhookDeliveries` client call is mocked (with `listWebhookSubscriptions`, which the page also calls). The real store, search and page run together, and the test asserts on the requests that go out.
- `src/modules/webhooks/tests/webhook-deliveries-rows.spec.ts` — Vitest spec for the row rendering of the webhook delivery log, which is the `WebhookDeliveriesFilters` component. It checks that rows expose stable `data-test` hooks (including the event type), that Replay and Refresh behave as expected, and that each row's record link depends on the viewer's abilities and on the registered event targets.
- `src/modules/webhooks/tests/webhook-edit-view.spec.ts` — Vitest suite that mounts the real `WebhookEdit` page against a real memory-history router and checks what the edit form sends to `updateSubscription`. It covers the PATCH rule that a cleared `description` must be sent as `null` (an empty string is invalid), and that an untouched field is omitted. It also covers the 412 reload flow and the absence of an enable/disable switch. The page's own load (`watchSubscription`) is left to `store.spec.ts`.
- `src/modules/webhooks/tests/webhook-target-confirm-once.spec.ts` — Vitest spec for the `WebhookTarget` page. It checks that the confirm-then-write controls (remove a signing secret, delete the subscription, pause the subscription) ignore a second press made before the first confirmation resolves. Each control must ask once and write once. A second group of tests checks that the page shows or hides controls according to the subscription record's own `actions` flags.
- `src/modules/webhooks/tests/webhook-target-history.spec.ts` — Vitest spec for the "History" link on a webhook subscription's page (`WebhookTarget.vue`). The link points to the audit log filtered on that subscription, and it should appear only for a caller who may read the audit log.
- `src/modules/webhooks/tests/webhooks-list-view.spec.ts` — Vitest spec for the webhook subscriptions list page (`WebhooksList.vue`). It covers two behaviors: sorting is done on the server (a header click writes `filters.sort`, and the URL is the first source read), and a failed load makes the empty table say the load failed instead of "no data". Only one client call is mocked, so the real store, search and page run together.
- `src/modules/webhooks/types.ts` — Holds view-only types for the webhooks module. These types wire a view to a presentational component. They are not part of the API contract (`@types`) and are not the store's own state.
- `src/modules/webhooks/views/WebhookCreate.vue` — Page for creating a webhook subscription. It renders a form (URL, description, event types), validates it, and calls the store to create the subscription. On success, the one-time secret is shown in a reveal modal. The visitor reaches the new subscription's detail page only after dismissing the modal.
- `src/modules/webhooks/views/WebhookDeliveries.vue` — Delivery-log page for the webhooks module. It connects the store's paginated deliveries search to the `WebhookDeliveriesFilters` component and keeps the current filters and page in the route query string. A filtered view, such as failed deliveries for one subscription, can then be bookmarked or shared. It has its own route rather than being a tab.
- `src/modules/webhooks/views/WebhookEdit.vue` — Edit page for a webhook subscription. It loads the record by route `id` and shows a form for `url`, `description` and `eventTypes`. Secret-ring actions and the on/off switch are not here. They live on the detail page, so this form only edits plain fields.
- `src/modules/webhooks/views/WebhookTarget.vue` — Read-only detail page for a single webhook subscription. It loads the record by route `id` and shows its fields, status, secrets and aside summary. It also hosts the actions the record permits: enable/disable, rotate and remove secrets, and delete. The page's own doc comment says every button appears only when the record's `actions` flag says the server would accept it.
- `src/modules/webhooks/views/WebhooksList.vue` — Webhook subscriptions list/search page (`WebhooksListPage`). It connects the webhooks store's paginated search to a filter form and a `DataTable`. Each row has view, edit and delete actions.

---
[[target-repo_INDEX|← target-repo index]]
