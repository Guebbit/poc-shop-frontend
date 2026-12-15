---
source: src/modules/tasks/views/TaskInbox.vue
source_sha256: 38066b4b81cee96b4f745597b9cf76de4636c21bd46744aceca4980a5b3f3333
context_sha256: fcee8d603d0adb2af12673951b1e9189084c1958d753aee0c186d17992606139
generated_at: 2026-12-14T13:04:36.786050+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/views/TaskInbox.vue

## Purpose
The staff task inbox page (component name `TaskInboxPage`). It connects the tasks store's paginated search to a filter form, sort and page-size selects, and a pager, like the other admin lists. Each row offers the status actions the server allows the viewer (`actions`). Rows link to a detail page, where the thread and assignment live.

## Key elements
- **Dual script blocks**: a plain `<script>` block that sets `name: 'TaskInboxPage'`, and a `<script setup>` block that holds the logic.
- **Store wiring**: `useTasksStore()` supplies `watchSearchRequests`, `deleteRequest`, `resolve`, `markSpam`, `reopen` and `assign`. Through `storeToRefs` it also supplies `filters`, `pageItemList`, `pageCurrent`, `pageSize`, `pageTotal` and `loading`.
- **Filter option lists and models**:
  - Options: `statusOptions`, `filterStatusOptions`, `filterCategoryOptions`, `filterAssigneeOptions`, `filterSourceOptions` and `filterKindOptions`. Each filter list starts with an "any" row.
  - Models: `statusChoice`, `categoryChoice`, `assigneeChoice`, `sourceChoice` and `kindChoice`, built with `useAnyFilterChoice`.
  - The assignee filter offers `null` (any), `'me'` and `'none'`.
- **`isFiltered`**: true when any filter other than `sort` has a truthy value. It picks the empty-state wording.
- **`useListUrlState`**: syncs filters, page and page size to the URL. It declares typed params: `text`, `email`, `status`, `category`, `source`, `kind`, `assignee`, `overdue` and `sort`.
- **`search` / `searchError`**: from `watchSearchRequests`. Failures are toasted through `notifyErrorMessages`.
- **`loadFailed`**: true when the search errored, nothing is loading and there are no rows. It separates a failed load from an empty inbox.
- **`handleSearch` / `handleReset`**: from `useListSearch`. They restart from page 1 and sync the URL.
- **`sortChoice` / `sortOptions`**: from `useServerSort`. The options are `createdAt` (oldest), `dueAt`, `status` and `email`, on top of the default newest-first order.
- **Row action pipeline**: `useBlockingError` provides `rowActionError`, and `useRowActions` provides `run` and `runConfirmed`.
  - `handleDoor(move, requestId)`: runs a status move (resolve, spam or reopen), then reloads with `search(true)`.
  - `handleTake(request)`: assigns the task to the session viewer's id, which also starts it. Then it reloads.
  - `handleDelete(requestId, subject)`: deletes after a confirmation that names the subject.
- **Template**: a `#tasks-page` root with a filter form in a `v-card`. The form has text, email and status fields, and more fields past the point the source was shown. The visible template code uses `data-test` attributes.

## Relationships
- `src/modules/tasks/store.ts`: `useTasksStore` provides the state, the search and the write actions.
- `src/modules/tasks/enums.ts`: `TaskStatus`, `TaskCategory`, `TaskSource` and `TaskKind` build the filter options and the URL param whitelists.
- `src/modules/tasks/task-kind.ts`: imports `taskKindKey`.
- `src/modules/tasks/task-ref.ts`: imports `taskRef`.
- `src/modules/tasks/tests/inbox-view.spec.ts`: the view's spec file. It is presumably its test, but its contents are not shown.
- Shared pieces from outside the module:
  - UI composables: `useRowActions`, `useListSearch`, `useListUrlState`, `useServerSort` and `useAnyFilterChoice`.
  - Molecules: `SortSelect`, `ListPagination`, `PageSizeSelect`, `ListSearchActions`, `ListEmptyState` and `InlineErrorAlert`.
  - Other helpers: `useSessionStore`, `useOrderNumberLink`, `useBlockingError`, `notifyErrorMessages`, `formatDateTime`, `useNotificationsStore` from `@guebbit/vue-toolkit`, and `vue-i18n`.

## Notes
- The "any" filter rows use `null` as their value. Vuetify reads an `undefined` item value as "use the title", which would post the translated label as the filter.
- A failed later search keeps the rows already on screen and shows a toast. Only an empty list plus an error counts as `loadFailed`.
- Search and reset errors toast. Row action errors (status move and delete) share one blocking `rowActionError`. The source says `ProductsList.vue` uses the same pattern.
- After each status move or take, the page reloads, because an active filter may no longer match the row.
- `handleTake` falls back to an empty string if `session.viewer` is missing.
- `referenceLink` (`useOrderNumberLink`) turns a task's reference into a link to the staff orders list "when the build ships one".
- `taskRef`, `taskKindKey`, `TriangleAlert`, `Inbox` and `formatDateTime` are imported. Their use is presumably in the template, which the visible content does not show.
