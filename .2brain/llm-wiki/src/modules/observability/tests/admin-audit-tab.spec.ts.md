---
source: src/modules/observability/tests/admin-audit-tab.spec.ts
source_sha256: e4c5fd1806b9d2ee6ac495369dcd85209cac485750db53be40d802d96ec32a01
context_sha256: 698f1b9e47bce72b2eb636efc6cdf45c77cab5fb7d5c0f0810d76cc90126cc5a
generated_at: 2026-12-14T11:46:19.948029+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/admin-audit-tab.spec.ts

## Purpose
Vitest spec for `AdminAuditTab.vue`, covering the self-fetching behavior that `use-audit-trail.spec.ts` does not. It checks that mounting fires the initial load, that the `target` prop reaches the request, and that the filter form's search re-fetches through the same `endpoint`. It also covers the target and flag filters, and the target column rendering.

## Key elements
- **`wireModulesIntoCore()`**: called at top level, before the mocks and router are set up.
- **`vi.mock('@api', …)`**: a partial mock. It keeps the real module (the component also reads the contract's `ListAuditEntriesOutcome` object at runtime). It replaces `listObservabilityAuditEntries` and `listAuditEntries` with mocks that resolve an empty page (`EMPTY_PAGE`) built with `contractResponse(...)`.
- **`router`**: a memory-history router. It nests the real routes from `collectModuleRoutes(enabledModules)` under `/:locale`, so a target can link to its real page.
- **`mountTab({ endpoint, target? })`**: creates and activates a fresh Pinia, because the copy buttons toast through the notifications store. It mounts `AdminAuditTab` with the vuetify, i18n, pinia and router plugins.
- **`SAMPLE_FLAG`** (`'sampleFlag'`): a flag no module owns. It shows the tab works for any declared flag.
- **`beforeEach`**: clears mocks and registers `SAMPLE_FLAG` through `registerAuditFlags`. It pushes `/en/audit` (the tab writes its state into the current route's query), loads the `en` locale, and merges an `audit-flag` label for the sample flag.
- **`chooseFlag(wrapper)`**: finds the `VSelect` labelled "Flag" and emits `update:modelValue` through `emitOn`. Vuetify's select has no native control to drive.
- **`rowOn(...)`** and **`mountWith(items)`**: `rowOn` builds an audit row fixture. `mountWith` queues a one-off `listAuditEntries` response built with `contractBody` and mounts the tenant tab.
- **Test groups**:
  - `endpoint selection`: the platform endpoint calls `listObservabilityAuditEntries` and the tenant endpoint calls `listAuditEntries`. The tenant request starts on the given `target`. The platform trail ignores `target` and shows no target or flag filters.
  - `the filter form`: submitting a search re-fetches with `actor` and `page: 1`.
  - `the target and flag filters (tenant trail)`:
    - The pre-filled target can be edited and searched.
    - A chosen flag is sent.
    - Reset clears both target and flag.
    - The flag select is hidden when no flag is declared.
    - A flag named in the `audit-flag` query param is sent only if a module declared it.
  - `the target column`: shows the type and a short id, linked to the record's page when it has one (`user e46df72f` links to `/en/users/<id>`). A type with no page, such as `api_key`, renders as plain text in a `SPAN`. A row with no target renders no `audit-target` cell.
  - `the correlation ids`: the group starts in the part of the file shown, but its contents are not visible here.

## Relationships
- **`src/modules/observability/components/AdminAuditTab.vue`**: the component under test, driven through the `endpoint`/`target` props and `data-test` hooks such as `filter-target`, `filter-flag`, `search-reset` and `audit-target`.
- **`tests/support/unit/mounted-vm.ts`**: provides `emitOn`, used to set the select's model.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `contractResponse` and `contractBody`, which build mock API responses from the generated `@api/schemas` response schemas.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore`, which wires the modules into the core before the routes are collected.
- Also uses `@/kernel/audit-flags` (`registerAuditFlags`), `@/kernel/registry` (`collectModuleRoutes`), `@/modules` (`enabledModules`), `@/i18n` and `@/ui/vuetify`.

## Notes
- Assertions on `flag` use `not.toHaveProperty('flag')` on the last call's argument. The comment says `flag` is not in every build's contract, so it is checked by key rather than by name.
- Tests chain promises (`flushPromises().then(...)`) and return them, rather than using `async`/`await`.
- Tests that need a different flag set call `registerAuditFlags([])` inside the test, overriding the `beforeEach` registration.
