---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/api-keys/
files: 21
updated: 2026-12-19T12:38:44.516179+00:00
---

# src/modules/api-keys/

## Purpose

The `api-keys` module manages machine-to-machine credentials. An admin can list, mint and revoke `sk_...` keys that a caller uses in place of a session. It has two screens: a paginated list and a "mint" form. A key's name, permissions and expiry are fixed when it is minted, so there are no edit or detail pages. The one-time plaintext secret is shown once in a reveal modal and is never kept in store state.

## Key parts

- **Module wiring** (`module.ts`, `routes.ts`, `index.ts`, `enums.ts`, `response-schemas.ts`)
  - `module.ts` is the manifest. It registers the routes, the navigation entry, the response schemas and the locale loaders with the app's module registry.
  - `routes.ts` holds the route table: the list route and the create route.
  - `index.ts` is the public barrel. Only things that sibling modules need are exported from it.
  - `enums.ts` re-exports runtime enums from the generated API, because `.vue` files can't import `@api` directly. It currently covers the list's sort enum.
  - `response-schemas.ts` selects every generated operation attributed to `api-keys` (derived from the `x-module` stamps in `openapi.yaml`). The module uses these for response-envelope contract validation.
- **State and validation** (`store.ts`, `schemas.ts`)
  - `store.ts` is the Pinia store `api-keys`. It wraps one `useStructureCrudApi` instance (search only) and adds hand-written mint and revoke actions. The generic create/remove paths would cache the plaintext secret, so these actions avoid them. Revoke patches the cached row by hand.
  - `schemas.ts` has the Zod schema `apiKeyCreateSchema` for the mint form. Its error messages are i18n thunks that resolve when validation runs, so they follow the active locale.
- **Views** (`views/`)
  - `ApiKeysList.vue` is a server-sorted, paginated `DataTable` with a per-row revoke action and a create button. It has no filter form. Revoked keys stay in the list, and the status chip shows the server's `status`.
  - `ApiKeyCreate.vue` is the form for name, permissions and expiry. After a successful mint it shows the secret-reveal modal, and dismissing the modal returns to the list.
- **Tests** (`tests/`)
  - Vitest specs cover routes (`meta.access` and `meta.can`), schemas, schema i18n, the store, the list's loading, URL-state and revoke behavior, and the create view.
  - `tests/e2e/` has Cypress specs for the functional flow, server-fault paths, role access and accessibility. They sit inside the module so that deleting the module also deletes its coverage.

## How it connects

The module's dependency-graph links are `src/infrastructure/`, `src/modules/account/`, `scripts/audit/` and the repository root. The file descriptions only support these relationships:

- The module registers itself with the app's module registry through `module.ts`. It reads generated API code, which is why `enums.ts` and `response-schemas.ts` exist. The route table that `response-schemas.ts` depends on is generated from `openapi.yaml`. The store follows the shape of the one in `src/modules/webhooks/`.
- The e2e specs use shared runners and helpers (`sweepA11y`, `actionTable`) and the preset personas, such as `admin`.
- The revoke confirmation can link to the audit trail (the `AuditLog` route) filtered on that key. The link appears only if the visitor holds `read:AuditLog` and the build includes that route.
- The descriptions don't say how `src/modules/account/`, `scripts/audit/` or the repository root are used, so no relationship is claimed for them here.

## Where to start

- `module.ts` shows what the module registers and how it plugs into the app.
- `store.ts` explains the least obvious design choice: the secret is returned to the caller but never cached.
- `views/ApiKeysList.vue` is the main user-facing screen.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_api_keys["src/modules/api-keys/"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_api_keys --- m_scripts_audit
    m_src_modules_api_keys --- m_src_infrastructure
    m_src_modules_api_keys --- m_src_modules_account
    style m_src_modules_api_keys stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]]

## Files
- `src/modules/api-keys/enums.ts` — Exposes the runtime enum constants that the api-keys module's templates branch on. A `.vue` file may not import `@api` directly, so this file re-exports each enum one at a time from the generated API. It currently covers the sort used by the credentials list.
- `src/modules/api-keys/index.ts` — Public barrel for the `api-keys` module. It defines what sibling modules may import from api-keys by re-exporting selected files. Its doc comment sets the rule that only things a sibling needs are published here.
- `src/modules/api-keys/module.ts` — Module manifest for the `api-keys` feature. It registers the module's routes, navigation entry, response schemas and locale loaders with the app's module registry. The feature covers machine-to-machine credential management: minting and revoking `sk_...` keys that a caller uses in place of a session. The module's `generic` subdomain is stated in a comment in the file.
- `src/modules/api-keys/response-schemas.ts` — Declares the response-schema rows for the `api-keys` backend module. It selects, from the generated schemas, every operation that the generated route table attributes to `api-keys` (the table is derived from `openapi.yaml`'s `x-module` stamps). The result is the list used for response-envelope contract validation of this module's endpoints.
- `src/modules/api-keys/routes.ts` — Defines the route table for the api-keys module. It has two screens: a list page and a create ("mint") page. There is no edit route because a credential's name, permissions and expiry are fixed at mint time. There is no detail route because every field fits in a list row.
- `src/modules/api-keys/schemas.ts` — Defines the Zod validation schema for the "mint a credential" (create API key) form. Error messages are i18n thunks, so they are translated when validation runs, not when the schema is defined, and they follow the active locale.
- `src/modules/api-keys/store.ts` — Pinia store (`api-keys`) for machine-to-machine credentials: list, mint, and revoke. It wraps a single `useStructureCrudApi` instance (search only) and adds two hand-written actions. These exist because the generic create/remove paths would cache the plaintext secret from a mint response in store state.
- `src/modules/api-keys/tests/api-key-create-view.spec.ts` — Vitest spec that mounts the real `ApiKeyCreate` page and checks two behaviors: how a backend refusal of unheld permissions (422) is shown on the permissions field, and how the curl line in the secret-reveal dialog appears and disappears. The store's `mintCredential` is spied to control the outcome.
- `src/modules/api-keys/tests/api-keys-list-loading.spec.ts` — Vitest spec for the `ApiKeysList` view. It checks that, while the credentials list is loading, the table shows the app's loading label (`generic.loading-state`) rather than the half-filled `generic.loading` ("loading {load}") that data tables previously showed by mistake. It also checks that a failed read makes the empty table show a "couldn't load" message instead of "no data".
- `src/modules/api-keys/tests/api-keys-list-revoke.spec.ts` — Vitest spec for the revoke confirmation in `ApiKeysList.vue`. It checks the confirm request's message and when it carries a link to the audit trail filtered on that key. The link appears only if the visitor holds `read:AuditLog` and the build has the `AuditLog` route.
- `src/modules/api-keys/tests/api-keys-list-url.spec.ts` — A Vitest spec verifying that the API keys (credentials) list view keeps its page, page size and sort in the URL. A link naming those values opens the list there, and the very first `listApiKeys` request already uses them. Clicking a sortable header writes the sort back to the URL.
- `src/modules/api-keys/tests/e2e/a11y.cy.ts` — Cypress accessibility sweep for the api-keys module. It declares the routes and page states to scan and hands them to the shared `sweepA11y` helper, running as the `admin` role (the only preset role with the `ApiKey` rules). The file is co-located with the module so that deleting the module also deletes its a11y coverage.
- `src/modules/api-keys/tests/e2e/actions.cy.ts` — Cypress e2e spec covering the api-keys module's server-fault paths. It feeds two failure scenarios (mint and revoke) into the shared `actionTable` runner. Each scenario has its request answered by a server fault. The UI must show the error alert, keep the user's state, and work again once the stub is removed.
- `src/modules/api-keys/tests/e2e/api-keys.cy.ts` — Cypress end-to-end spec for the admin-only `api-keys` module. It drives the real app through the list page and the full mint-then-revoke flow. Accessibility checks live in a separate spec, so this file covers only functional behavior.
- `src/modules/api-keys/tests/e2e/roles.cy.ts` — Cypress e2e spec that checks who may open the API key pages. Each persona visits the pages listed here, and the browser's behavior must match what that persona's own permission rules say. It lives inside the `api-keys` module so that deleting the module also deletes its role sweep.
- `src/modules/api-keys/tests/routes.spec.ts` — A Vitest spec that pins the `meta.access` and `meta.can` values declared by each api-keys route. It checks the module's raw route records directly, looked up by name, so it needs neither a resolved router, the locale prefix, nor the rest of the app. It exists because a route that silently loses `meta.access` looks the same as a public one. The expected values are therefore written out by hand instead of being derived. It lives with the module because it is a fact about this domain.
- `src/modules/api-keys/tests/schemas-i18n.spec.ts` — Verifies that the api-keys module's Zod validation messages follow the active locale. It checks that `apiKeyCreateSchema` and the module's English and Italian locale dictionaries agree. The general mechanism, a thunked message that re-resolves at parse time, is proven elsewhere in `tests/cross-cutting/schemas-i18n.spec.ts` with an invented schema. This file lives with the domain and covers the real schema. It uses the real vue-i18n instance, not a mocked `t`, because a mock would still pass when a message was frozen in the wrong language.
- `src/modules/api-keys/tests/schemas.spec.ts` — Vitest unit tests for `apiKeyCreateSchema`, the validation schema behind the API-key "mint" form (name, permissions, expiry). It covers the validation rules only. Per the module comment, the error messages themselves are tested in `schemas-i18n.spec.ts`.
- `src/modules/api-keys/tests/store.spec.ts` — Unit tests for the api-keys Pinia store (`useApiKeysStore`). They mock `orvalMutator` directly and inspect the raw requests the store's actions send, following the same shape as `src/modules/webhooks/tests/store.spec.ts`. The file covers behavior unique to this store: the plaintext secret returned by a mint must reach the caller but never be left in cached state, and revoking patches the cached row by hand because the revoke response has no updated record.
- `src/modules/api-keys/views/ApiKeyCreate.vue` — Page for minting a new API credential. It renders a form (name, permissions, expiry) and, after a successful mint, shows the one-time secret in a reveal modal. There is no detail page to redirect to, so dismissing the modal returns to the keys list.
- `src/modules/api-keys/views/ApiKeysList.vue` — The credentials list page for the api-keys module (component name `ApiKeysListPage`). It shows machine-to-machine API keys in a server-sorted, paginated `DataTable` with a per-row revoke action and a create button. There is no filter form. The only query criteria are the header sort, the page and the page size. Revoked keys stay in the list, and the status chip shows the server-provided `status` rather than anything derived locally.

---
[[target-repo_INDEX|← target-repo index]]
