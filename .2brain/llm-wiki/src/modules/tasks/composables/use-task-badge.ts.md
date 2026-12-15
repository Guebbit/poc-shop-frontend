---
source: src/modules/tasks/composables/use-task-badge.ts
source_sha256: 8c87cbd80d90e03a22a77b1dd0105012f34afa11a286d6c80cf05bd3df389825
context_sha256: 4139b7d9bce44419cd012a24f242f91daae6ad84d986fbdd9a249d74f979ae6b
generated_at: 2026-12-14T12:58:26.332348+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/composables/use-task-badge.ts

## Purpose
Provides the count shown on the inbox's nav entry: tasks waiting for someone (unassigned) plus tasks held by the signed-in person. It reads `GET /tasks/summary` when a person who may read tasks appears, and again whenever a task notice reaches the bell, so the number stays current without polling.

## Key elements
- `useTaskBadge()` (exported): called once, from the nav entry's `badge` accessor. Returns a `Ref<number | undefined>`: `summary.mine + summary.unassigned`, or `undefined` while there is no summary.
- `useTaskNoticeCount()` (internal): a computed count of notices from `useInboxNotices()` whose `code` starts with `TASK_NOTICE_PREFIX`.
- `TASK_NOTICE_PREFIX` (`'notifications.staff.task-'`): matches the codes `task-opened`, `task-due-soon`, `task-overdue` and `task-assigned`.
- `readerId` (computed, inside `useTaskBadge`): the viewer's id if `session.isAuth` and `session.can('read', 'Task')`, otherwise `undefined`.

## Relationships
- `src/modules/tasks/store.ts`: uses `useTasksStore()`. It takes the `summary` ref through `storeToRefs`, writes `undefined` to it when the reader goes away, and calls the store's `loadSummary()` to fetch it.
- `src/modules/tasks/module.ts` and `src/modules/tasks/index.ts` are graph neighbors. The file itself says only that the nav entry's `badge` accessor calls `useTaskBadge`. It doesn't show which neighbor does this.

## Notes
- The file also depends on the session store (`isAuth`, `can('read', 'Task')`, `viewer?.id`), the inbox notices (`useInboxNotices()`) and the ambient error handler (`useAmbientError()`) from outside the tasks module.
- There are two refresh triggers:
  - A watch on `readerId` with `immediate: true` and `flush: 'post'`. A defined id loads the summary. An undefined id clears it.
  - A watch on the task-notice count. It reloads only when the count grows (`now > before`) and `readerId` is defined.
- `flush: 'post'` makes the read run after the session's own per-person reset, so it lands on a clean store.
- Watching the id, not just "someone is signed in", means the summary is re-read if another account takes over the tab without a sign-out.
- A failed read leaves the badge at its last count. The error goes to the ambient error handler, and the person is told once.
- Notices that are removed or read lower the count and don't trigger a reload.
