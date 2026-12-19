---
source: tests/unit/kernel/inbox-notices.spec.ts
generated_at: 2026-12-19T12:25:15.044050+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/inbox-notices.spec.ts

## Purpose
Unit test for the kernel's `useInboxNotices` composable. It checks that the kernel reads from the bell (the toolkit's notifications store) only the messages that the inbox stamped, and ignores messages from other sources.

## Key elements
- `put(id, code, readAt?)`: test helper. It adds a persistent message to the `@guebbit/vue-toolkit` notifications store through `addMessage('text', EToastType.PRIMARY, -1, {...})`. The message has `meta: { source: 'inbox', notification: { id, code, readAt } }`, which is how the inbox store writes its rows.
- `beforeEach`: installs a fresh Pinia with `setActivePinia(createPinia())`, so each test gets an empty store.
- `describe('reading the bell from the kernel')` has one test, `lists only the messages the inbox stamped`:
  - It adds one inbox message with code `notifications.staff.task-opened`.
  - It adds a second message with `meta.source: 'something-else'` and the same code.
  - It runs `useInboxNotices()` inside `effectScope().run(...)` and expects the mapped `code` values to equal `['notifications.staff.task-opened']`. The foreign message is excluded.

## Relationships
- The file has no graph neighbors, so no other file in the dependency graph interacts with it.
- It imports `useInboxNotices` from `@/kernel/inbox-notices.ts`, the unit under test. It reads `.value` as a list of notices that have a `code`.
- It uses `useNotificationsStore` and `EToastType` from `@guebbit/vue-toolkit` to seed data.
- It deliberately does not import the notifications module or any other sibling module. The header comment says it writes messages "exactly as the notifications module writes them", so the kernel test stays independent.

## Notes
- The seeded message shape (`persistent: true`, `meta.source: 'inbox'`, `meta.notification`) is a contract duplicated from the notifications module. If that module changes the shape, this test's `put` helper has to change with it.
- `useInboxNotices()` is called inside `effectScope().run(...)`, which suggests it creates reactive state (such as a computed) that needs an active scope.
- `readAt` is accepted by `put` but not exercised by the current test.
