---
source: src/modules/tasks/tests/inbox-view.spec.ts
source_sha256: beea3e8789090d08c349685956f4c3a5b999a9fd284d72facc863942645900b6
context_sha256: 8b0f089773285dfc163d490d22c198d889abe406aebd227519cddc58166dba47
generated_at: 2026-12-14T13:02:20.304009+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/inbox-view.spec.ts

## Purpose
Vitest spec that mounts the real `TaskInbox` view against the shared MSW server. It checks that address filters reach the search request body, that a typed filter is sent on submit, and that "take" assigns the task to the signed-in viewer. The store, generated client and interceptors are real, and only the network is faked.

## Key elements
- **`router`**: a memory-history router built from `collectModuleRoutes(enabledModules)` under `/:locale`, so the page reads filters from the address it was opened on.
- **Second app (`createApp({}).use(router)`)**: never unmounted. The router resets its current route when the last app using it unmounts, and a task row's link inherits `locale` from that route. Without this app, the unmounting page threw "Missing required param".
- **`searchBodies` / `assignBodies`**: capture the JSON bodies of `POST /tasks/search` and `POST /tasks/t1/assign`. They are reset in `beforeEach`.
- **`openInbox(address)`**: pushes the route, mounts `TaskInbox` with router, vuetify and i18n, and flushes promises so the first search settles.
- **`beforeEach`**: installs a fresh Pinia, registers default search and assign handlers, and loads the `en` locale.
- **`failSearch()`**: makes every search return a 500 and records each body.
- **Test groups**:
  - *filters*: `status`, `assignee`, `overdue` and `kind` from the query reach the first search body. A typed `text` filter is sent with `page: 1` on form submit.
  - *reference*: a row shows a short `#702aaaaa` reference, described as the same one used in the mail subject.
  - *message*: a row shows `messagePreview`, and the open link points to `/tasks/t1`.
  - *unknown kind*: a row with an unrecognised `kind` shows the generic word "Task" instead of a raw `task-kind.` key.
  - *take*: clicking `task-take` posts `{ userId: 'staff-1' }`.
  - *failed load*: covers the load-failed panel, Retry, and keeping old rows on a later failure.

## Relationships
- **`src/modules/tasks/views/TaskInbox.vue`**: the component under test. The spec reaches it through `data-test` hooks such as `filter-text`, `task-item`, `task-ref`, `task-take` and `tasks-load-failed`.
- **`tests/support/unit/msw-server.ts`**: supplies the shared MSW `server`, whose handlers for the task endpoints this spec overrides in each test.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at import time to wire the modules into the core.
- **`tests/support/unit/fixtures-tasks.ts`**: `aTask` and `aTaskListItem` build the response payloads.
- It also uses the real `useSessionStore` (to set the viewer), `collectModuleRoutes`, `enabledModules`, `i18n`/`loadLocale` and the vuetify plugin.

## Notes
- The "unknown kind" tests stub `PROD=true` and `VITE_CONTRACT_THROW=''` so response validation is report-only, so the unknown kind passes through. `vi.unstubAllEnvs()` restores the values in `afterEach`.
- The unknown-kind item is spread after the fixture, because the fixture's own contract check would refuse the unknown kind.
- The retry test overrides the search handler after the first failed load. It expects exactly two search bodies: the failed one and the retry.
- The "later search fails" test uses the `search-reset` button rather than a plain submit, because a plain submit skips an unchanged query. It expects the old rows to stay and no failure panel to show, since the toast reports the error.
- The viewer is set directly on the session store (`staff-1`, `sam@example.com`) in the take test.
