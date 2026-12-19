---
source: src/modules/tasks/task-ref.ts
generated_at: 2026-12-19T11:48:59.580073+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/task-ref.ts

## Purpose
Provides the short, human-readable reference of a task: the last eight characters of its id. This is the same `[#ref]` the support mailbox's mails carry in their subject, so staff can match a mailbox thread to its task.

## Key elements
- `taskRef(id: string): string`: returns the task's `#ref` text by delegating to `shortRef(id)`. The doc comment describes the result as the id's last eight characters, as the backend writes it in a mail subject.

## Relationships
- Imports `shortRef` from the shared formatters module (`@/infrastructure/utils/formatters.ts`), which does the actual formatting.
- The neighbors `src/modules/tasks/index.ts`, `src/modules/tasks/views/TaskDetail.vue` and `src/modules/tasks/views/TaskInbox.vue` are linked to this file in the dependency graph. The file's content doesn't show how they use it.

## Notes
- `taskRef` is a thin wrapper. The eight-character rule lives in `shortRef`, not here.
- The reference must stay consistent with what the backend puts in mail subjects. Otherwise staff can't match mailbox threads to tasks.
