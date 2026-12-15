---
source: src/modules/tasks/tests/task-badge.spec.ts
source_sha256: 06cfac831897824d2c898a3bac21f81a98fe8cf8ff8fef6c39c3c76009fbd7a2
context_sha256: 235a9b37bcbdcf168457dda4009727995979f4df4099bc1b3898b1e92a7f5e01
generated_at: 2026-12-14T13:03:19.680913+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/task-badge.spec.ts

## Purpose
Vitest spec for the inbox navigation badge (`src/modules/tasks/composables/use-task-badge.ts`) in the tasks module. It checks that the badge reads `GET /tasks/summary` for a person who may read tasks and shows unassigned plus mine. It also checks that the badge refreshes when a task notice reaches the notification bell, and that it clears when the person lacks permission or signs out.

## Key elements
- `wireModulesIntoCore()`: called at module load to set up the module wiring the tests rely on.
- `counts` / `reads`: `counts` is the payload the mocked `/tasks/summary` returns. `reads` records each request and whether its `Session-Passive` header was `'true'`.
- `scopes` and the `afterEach` hook: every badge runs in its own `effectScope`, and `afterEach` stops them all.
- `wireBadge()`: finds the `TaskInbox` entry in `tasksModule.navigation`, runs its `badge()` accessor inside a new effect scope, and returns the resulting ref.
- `signIn(can)`: sets a stub `SessionViewer` on the session store, calls `signInForTest()`, then sets tenant abilities with `setAbilities`.
- `beforeEach`: creates a fresh Pinia, resets `counts` to `{ open: 9, mine: 2, overdue: 1, unassigned: 3 }`, clears `reads`, and registers an MSW handler for `*/tasks/summary`.
- Test cases:
  - With `read Task`, the badge is 5 (unassigned 3 + mine 2), and exactly one passive read is made.
  - With only `read Order`, the badge is `undefined` and no request is made.
  - After sign-out, the badge becomes `undefined`.
  - A `notifications.staff.purchase-hold-placed` notice does not trigger a re-read. A `notifications.staff.task-opened` notice does, and the badge becomes 6.
  - A `notifications.staff.task-overdue` notice also triggers a re-read.

## Relationships
- `src/modules/tasks/module.ts`: the default export `tasksModule` supplies the `navigation` entry named `TaskInbox`, whose `badge` accessor is the code under test.
- `tests/support/unit/msw-server.ts`: provides the shared MSW `server`. The spec adds a per-test handler to it in `beforeEach`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is called at import time.
- `tests/support/unit/fake-session.ts`: `signInForTest` and `signOutForTest` simulate the session's sign-in and sign-out.
- `tests/support/stub.ts`: `asStub` builds a partial `SessionViewer` stub.

## Notes
- The spec also uses `useSessionStore` (from the app's session infrastructure) and `useNotificationsStore` from `@guebbit/vue-toolkit`. The tests post messages to the notifications store to simulate bell notices.
- The registered credential is shared across tests, so a badge left running would react to the next test's sign-in and make reads on its behalf. This is why each badge gets its own scope and `afterEach` stops them.
- Notices are identified by `meta.notification.code` (with `meta.source: 'inbox'`). Only task codes trigger a re-read.
- Each notice test awaits `nextTick()` and then `flushPromises()` before asserting.
