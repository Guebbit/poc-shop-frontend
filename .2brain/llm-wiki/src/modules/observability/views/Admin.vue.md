---
source: src/modules/observability/views/Admin.vue
source_sha256: ba62b32dba826623604bb59bae9cd576dfdff66a21f7f1db7fdc28a7437b37c4
context_sha256: dbc2977930a3de50b44d16d9d6c7739e8b8ecdbafb8bfa66e9e986af31c361c5
generated_at: 2026-12-14T11:49:38.978936+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/views/Admin.vue

## Purpose
Admin dashboard shell for the observability module. It holds the active-tab state and passes shared observability state and fetchers from `useAdminObservability` to the overview and audit tabs. The tabs render themselves from what this view gives them.

## Key elements
- **Named script block**: a plain `<script>` block exports `{ name: 'AdminPage' }`. This gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`activeTab`**: a `ref<AdminTabKey>` that starts as `'overview'` and is bound with `v-model` to both `v-tabs` and `v-tabs-window`.
- **`useAdminObservability()` destructuring**: provides `health`, `metrics`, `loadingHealth`, `loadingMetrics`, `errorHealth`, `errorMetrics` and `fetchAll`.
- **`overviewLoading`**: a computed that is `true` while either the health or the metrics request is in flight.
- **`onMounted`**: calls `fetchAll()` once, with `void` and an eslint-disable comment for the floating promise. The comment says the read resolves into the composable's error state instead of rejecting.
- **Template**: a root `#admin-page` div with two tabs, `overview` and `audit`. They carry `data-test` hooks (`admin-tab-overview`, `admin-tab-audit`), and labels come from `t('admin-page.tab-overview')` and `t('admin-page.tab-audit')`.

## Relationships
- **`src/modules/observability/composables/use-admin-observability.ts`**: supplies all overview data, loading flags, errors and `fetchAll`.
- **`src/modules/observability/components/AdminOverviewTab.vue`**: receives `health`, `metrics`, `loading` (the `overviewLoading` value), `health-error` and `metrics-error` as props. Its `@refresh` event is wired to `fetchAll`.
- **`src/modules/observability/components/AdminAuditTab.vue`**: rendered with the static prop `endpoint="platform"`. It is not given any composable state. Per the doc comment, it reads and fetches for itself.
- **`src/modules/observability/types.ts`**: provides the `AdminTabKey` type for `activeTab`.

## Notes
- Only the overview tab's data is loaded on mount by this view. The audit tab manages its own data.
- Both tab panes sit inside `v-tabs-window`, and the window and the tab bar share the same `activeTab` model.
