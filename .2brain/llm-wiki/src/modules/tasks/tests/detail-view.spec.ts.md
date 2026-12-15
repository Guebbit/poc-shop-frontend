---
source: src/modules/tasks/tests/detail-view.spec.ts
source_sha256: 49f3fe12108e9250c5cd7dc8d1209c9e7171c8384c525212926937ca17d775c8
context_sha256: 2ae91e138bf9865809ff8f30b71ab40736f10bc19f111890284980ffc9cdffa1
generated_at: 2026-12-14T13:00:47.955678+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/detail-view.spec.ts

## Purpose
Vitest spec that mounts the real `TaskDetail` page against the shared MSW server and checks what it renders and which writes it sends. It covers the task reference, record link, unknown task kinds, "take" assignment, notes, the audit-log "History" link, and touch-sized buttons.

## Key elements
- **Setup:** `wireModulesIntoCore()` and `tasksModule.setup()` run at module load. The wiring helper does not run each module's `setup`, which registers the record routes.
- **`router`:** a memory-history router. It nests `collectModuleRoutes(enabledModules)` under `/:locale`, so the page can read the task id from the address.
- **`openDetail(task)`:** registers an MSW handler for `GET */tasks/t1` that returns `task`. It then pushes `/en/tasks/t1`, mounts `TaskDetail` with the router, Vuetify and i18n, and flushes promises.
- **`beforeEach`:**
  - Creates a fresh Pinia.
  - Resets `assignBodies` and `noteBodies`.
  - Sets the session viewer to `staff-1`.
  - Registers MSW handlers for `POST */tasks/t1/assign` and `POST */tasks/t1/notes`, which record the request bodies.
  - Loads the `en` locale.
- **`signIn(canReadAuditLog)`:** calls `signInForTest()`, then sets tenant abilities to `read:AuditLog` or to none.
- **`resizeTo(width)`:** stubs `innerWidth` and calls `vuetify.display.update()`.
- **`everyAction()`:** returns a task with every action flag enabled, assigned to someone else, so all buttons render.
- **Test groups:**
  - **Reference:** shows `#` plus the last 8 characters of the id.
  - **Record link:** a `user` link renders "Account u9" pointing at `/en/users/u9`, and the page shows "Data export failed".
  - **Unknown kind:** with `PROD` stubbed, an unknown kind shows the generic "Task ·" text and no raw `task-kind.` key.
  - **Take:**
    - Clicking posts `{ userId: 'staff-1' }`.
    - The assignee name is then shown and the take button disappears.
    - The label reads "Take over" when another user holds the task and "Take" when it is unassigned.
    - There is no button on the viewer's own task.
  - **Notes:**
    - The trimmed draft is posted and shown, and the textarea is cleared.
    - There is no composer when `actions.note` is false.
  - **History:** the `task-history` link goes to `/en/audit?target=t1` with `read:AuditLog` and is absent without it.
  - **Touch sizing:** all action buttons have `v-btn--size-large` at 375px. The take and note-add buttons have `v-btn--size-small` at 1280px.

## Relationships
- `src/modules/tasks/views/TaskDetail.vue`: the component under test, found through `data-test` selectors.
- `src/modules/tasks/module.ts` (`tasksModule`): its `setup()` is called to register the task routes.
- `tests/support/unit/msw-server.ts`: supplies the shared `server`, whose handlers are overridden per test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` connects the modules to the core.
- `tests/support/unit/fixtures-tasks.ts`: `aTask` builds task fixtures.
- `tests/support/unit/fake-session.ts`: `signInForTest` signs in for the History tests.

## Notes
- Tests are written as returned promise chains, not `async/await`.
- The unknown-kind test stubs `PROD=true` and `VITE_CONTRACT_THROW=''`. Production validation is then report-only, and the response passes through unchanged. The task is built by spreading `aTask()` because the fixture's own contract check would reject the unknown kind.
- The touch-sizing tests assume no audit-log access, so there is no History button. The `ACTIONS` list is the buttons expected without it.
- The touch-sizing `afterEach` unstubs globals and re-syncs Vuetify's display.
