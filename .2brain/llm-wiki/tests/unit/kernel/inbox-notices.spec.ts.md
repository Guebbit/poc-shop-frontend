---
source: tests/unit/kernel/inbox-notices.spec.ts
generated_at: 2026-12-14T14:53:42.875013+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/inbox-notices.spec.ts

## Purpose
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
