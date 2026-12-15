---
source: src/modules/tasks/store.ts
source_sha256: 6627c6c4caa50cbc4543d51e61a98ca82ff84de3a4574fbbbdacfa50be17547f
context_sha256: c8c3d220806f853b8a2d5a0d265de10e9f8a7703469ed08eef757eb1b5a92fa3
generated_at: 2026-12-14T12:59:59.913351+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/store.ts

## Purpose
Pinia store (`useTasksStore`) for the tasks module. It serves two audiences: the public contact-form submit, and the staff inbox (search, detail page, status changes, notes, badge counts). The inbox is built on the toolkit's `useStructureCrudApi`, like the users, products and orders stores.

## Key elements
- **`useTasksStore`**: the only export, a setup-style Pinia store with id `tasks`.
- **Inbox state from `useStructureCrudApi<TaskListItem, string, TaskFilters>`**: it is configured with `resourceKey: 'tasks'` and the shared `queryClient`.
  - Exposes `requests` (record cache), `requestsList`, `filters`, `loading`, `pageCurrent`, `pageSize`, `pageTotal` and `pageItemList`.
  - Exposes actions renamed as `fetchPaginationRequests`, `watchSearchRequests` and `deleteRequest`.
  - `search` calls `searchTasks` (`POST /tasks/search`) with the filters and page in the body. The `sort` CSV is converted with `sortTokensOf(filters.sort, TaskSortItem)`.
  - `remove` calls `deleteTask`.
  - There is no `list`, `get` or `create`.
- **`TaskFilters`**: `SearchTasksRequest` without `page`, `pageSize` and `sort`, plus `sort` as a single CSV string (the form held in a URL).
- **`task`**: ref holding the task currently shown on the detail page.
- **`summary`**: ref holding the staff badge counts (`TaskSummary`: open, mine, overdue, unassigned).
- **`loadTask(id)`**: fetches one task with `getTask`.
- **`loadSummary()`**: fetches the counts with `getTaskSummary(asPassive())`. The call is passive so it doesn't keep a staff session from idling out.
- **`resolve`, `markSpam`, `reopen`, `assign(id, userId)`, `unassign`**: status and assignment doors. Each returns the task after the move and stores it as `task`.
- **`addNote(id, body)`**: calls `createTaskNote` with an idempotency key from `noteIdempotencyKeys`. The key is per task and text.
- **`submitContact(message, options?)`**: the public contact submit. It calls `createContactTask` through `sendKeyed` with `contactIdempotencyKey`, wrapped in `fetchAny` rather than `createOne`, so nothing is cached into the inbox. `options` are axios overrides.

## Relationships
- **`src/modules/tasks/views/Contact.vue`**: calls `submitContact`. It passes a solved `HumanCheck` token through `options`.
- **`src/modules/tasks/views/TaskInbox.vue`**: uses the inbox state and actions: filters, paging, `watchSearchRequests` and `deleteRequest`.
- **`src/modules/tasks/views/TaskDetail.vue`**: uses `task` and the load, status, assignment and note actions.
- **`src/modules/tasks/composables/use-task-badge.ts`**: uses `summary` and `loadSummary` for the staff badge.
- **`src/modules/tasks/index.ts`**: the module entry point.
- **`src/modules/tasks/tests/store.spec.ts`** and **`src/modules/tasks/tests/contact-view.spec.ts`**: cover the store and the contact view.

The view and composable links are inferred from the roles described in the store's comments, not from the neighbors' code. The store also relies on shared infrastructure helpers for idempotency keys, passive requests, the query client, request tickets, viewer-change resets and sort tokens. API calls and types come from `@api` and `@types`.

## Notes
- **Stale-answer guard**: `keep` and `loadSummary` take a ticket from `createRequestTickets()` before the request. A response is stored only if `claim.isSameEra()` still holds. `useResetOnViewerChange` clears `task` and `summary` and calls `tickets.reset()`, so a late answer for the previous viewer can't land in the next viewer's state. The badge re-reads on its own (`flush: 'post'`).
- **Idempotency keys**: a lost connection or `IDEMPOTENCY_IN_FLIGHT` resends the same key. Any answer, including a 5xx, mints a fresh key. This matters most for notes, which have no delete door.
- **Search uses POST on purpose**: a POST is never browser-cached, so a reload can't return a row that was just deleted.
- **Available actions come from the server**: which status doors are offered is the task's own `actions` field and is never recomputed in the store.
