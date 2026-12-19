---
source: src/modules/tasks/tests/inbox-view.spec.ts
source_sha256: 60bdf40f380262df9397363692daa67316c1da0532701476c4068e54d8c8f15e
context_sha256: 8b0f089773285dfc163d490d22c198d889abe406aebd227519cddc58166dba47
generated_at: 2026-12-19T11:49:17.250500+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/inbox-view.spec.ts

## Purpose
Vitest spec that mounts the real `TaskInbox` view against the shared MSW server. The store, generated client and interceptors are real, and only the HTTP wire is faked. It checks that address filters reach the search body, that typed filters are sent on submit, that "take" assigns the task to the viewer, and how the list renders and fails.

## Key elements
- **`router`**: a memory-history router with `/:locale` and the child routes from `collectModuleRoutes(enabledModules)`. The page reads its filters from the address it was opened on.
- **`createApp({}).use(router)`**: a second app on the router that is never unmounted (see Notes).
- **`searchBodies` / `assignBodies`**: capture the JSON bodies of `POST */tasks/search` and `POST */tasks/t1/assign`. They are reset in `beforeEach`.
- **`openInbox(address)`**: pushes the address, waits for the router, mounts `TaskInbox` with router, vuetify and i18n, and flushes promises so the first search settles.
- **`beforeEach`**: sets a fresh Pinia, clears the captured bodies, installs default search and assign handlers, and calls `loadLocale('en')`. The default search returns one list item with `actions.assign: true`. The default assign returns a task assigned to `staff-1`/Sam.
- **`failSearch()`**: makes every search record its body and return HTTP 500.
- **Test groups:**
  - *filters*: `status`, `assignee`, `overdue` and `kind` in the URL appear in the first search body. Typing in `filter-text` and submitting sends `{ text: 'parcel', page: 1 }`.
  - *reference*: each row shows a short ref (`#702aaaaa`) built from the id `65dc8a99604c307b702aaaaa`.
  - *message*: the row shows `messagePreview`, and the open link points to `/tasks/t1`.
  - *unknown kind*: an unrecognised kind renders the generic word "Task", not a raw `task-kind.` key.
  - *take*: clicking `task-take` posts `{ userId: 'staff-1' }` for the session viewer, then the list reloads, giving 2 searches.
  - *failed load*: a failed first search shows `tasks-load-failed` and not "No messages yet". Retry searches again and lists the result. A failed later search (triggered via `search-reset`) keeps the old rows and shows no failure panel.

## Relationships
- **`src/modules/tasks/views/TaskInbox.vue`**: the component under test, mounted for every case.
- **`tests/support/unit/msw-server.ts`**: supplies the shared `server`, whose handlers this spec overrides for each case.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at import time, before the router is built.
- **`tests/support/unit/fixtures-tasks.ts`**: `aTask` and `aTaskListItem` build the response payloads.

## Notes
- The extra never-unmounted app exists because the router resets its current route when the last app using it unmounts. A task row's link inherits `locale` from that route, so without the extra app the unmounting page threw "Missing required param".
- The unknown-kind test stubs `PROD=true` and `VITE_CONTRACT_THROW=''`, because production validation is report-only (`isReportOnly` in `src/infrastructure/http/validate.ts`). It spreads the bad `kind` after the fixture call, because the fixture's own contract check would refuse it. `vi.unstubAllEnvs()` runs in `afterEach`.
- The take test waits with `vi.waitFor` for the post-assign reload search, so that request doesn't leak into the next case's count.
- The "later search fails" test resets `searchBodies` and uses the reset button, because a plain submit skips an unchanged query.
