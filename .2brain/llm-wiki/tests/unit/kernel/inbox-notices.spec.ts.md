---
source: tests/unit/kernel/inbox-notices.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:53:42.875013+00:00
=======
generated_at: 2026-12-19T06:42:24.661325+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/inbox-notices.spec.ts

## Purpose
<<<<<<< HEAD
Unit test for the kernel's `useInboxNotices` composable, imported via the `@/kernel/inbox-notices.ts` path alias. It checks that the kernel's view of the notification "bell" includes only messages stamped by the inbox. The test writes messages straight into the `@guebbit/vue-toolkit` notifications store, mirroring how the notifications module writes them, so it doesn't import any sibling module.

## Key elements
- `put(id, code, readAt?)` — helper that adds a persistent message to the toolkit's `useNotificationsStore()` with `meta.source: 'inbox'` and `meta.notification: { id, code, readAt }`. It uses `EToastType.PRIMARY` and a duration of `-1`.
- `beforeEach` — activates a fresh Pinia (`setActivePinia(createPinia())`) so each test gets an empty store.
- `describe('reading the bell from the kernel')` — contains the single test, "lists only the messages the inbox stamped":
  - It adds one inbox message with code `notifications.staff.task-opened`.
  - It adds a second message with `meta.source: 'something-else'`.
  - It runs `useInboxNotices()` inside `effectScope().run(...)`.
  - It expects `.value` mapped to `code` to equal `['notifications.staff.task-opened']`, so the foreign-source message is filtered out.

## Relationships
- No graph neighbors are listed for this file.
- Exercises `useInboxNotices`, imported through the `@/kernel/inbox-notices.ts` alias.
- Depends on `useNotificationsStore` and `EToastType` from `@guebbit/vue-toolkit`, plus Pinia and Vue's `effectScope`.
- Imports no sibling project modules, so it relies on the store's message shape rather than the notifications module.

## Notes
- The `meta` shape (`source: 'inbox'`, `notification: { id, code, readAt }`) is duplicated here by convention. If the notifications module changes how it writes messages, this helper must be updated by hand.
- `useInboxNotices()` returns a reactive value, read via `.value`. It is called inside an `effectScope`, which is needed to run it outside a component.
- `readAt` is accepted by `put` but not used in the current test.
=======
Unit test for the kernel's `useInboxNotices` composable. It checks that the composable returns only the messages the inbox stamped in the `@guebbit/vue-toolkit` notifications store. Test rows are written directly into the toolkit store, in the same shape the notifications module uses (persistent, `meta.source: 'inbox'`). This means the test imports no sibling module.

## Key elements
- `put(id, code, readAt?)`: test helper. It calls `useNotificationsStore().addMessage('text', EToastType.PRIMARY, -1, …)` with `persistent: true` and `meta: { source: 'inbox', notification: { id, code, readAt } }`. It simulates a row written by the inbox store.
- `beforeEach`: sets a fresh Pinia with `setActivePinia(createPinia())`, so each test starts with an empty store.
- `describe('reading the bell from the kernel')` with one test, `lists only the messages the inbox stamped`:
  - Adds an inbox row with code `notifications.staff.task-opened`.
  - Adds a second message with `meta.source: 'something-else'`.
  - Runs `useInboxNotices()` inside `effectScope().run(...)`.
  - Expects the mapped `code` list to equal `['notifications.staff.task-opened']`.

## Relationships
- The file has no graph neighbors (no dependency-graph links to other files in the wiki).
- Outside the graph, it imports `useInboxNotices` from `@/kernel/inbox-notices.ts` (the module under test), and `useNotificationsStore` and `EToastType` from `@guebbit/vue-toolkit`.
- Uses Pinia for store setup, Vue's `effectScope` to run the composable, and Vitest as the runner.
- The module doc comment says the notifications module is deliberately not imported. The test duplicates its message shape instead.

## Notes
- `useInboxNotices()` returns something with a `.value` (a ref or computed) whose items expose `code`.
- The test only exercises filtering by `meta.source`. The `readAt` parameter of `put` is not used in the current test.
- The fixture shape (`persistent`, `meta.source: 'inbox'`, `meta.notification`) must be kept in sync by hand with what the notifications module writes.
>>>>>>> core
