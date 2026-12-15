---
source: src/modules/tasks/task-ref.ts
generated_at: 2026-12-14T13:00:17.148715+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/task-ref.ts

## Purpose
Provides the short reference of a task: the last eight characters of its id. This is the same `[#ref]` that the support mailbox's mails carry in their subject, so staff can match a mailbox thread to its task.

## Key elements
- `taskRef(id: string): string` — the only export. It returns the `#ref` text of a task, as the backend writes it in a mail subject. It delegates to `shortRef` from `src/infrastructure/utils/formatters.ts`.

## Relationships
- Imports `shortRef` from `src/infrastructure/utils/formatters.ts`. This is the only dependency visible in the file.
- The graph lists `src/modules/tasks/index.ts`, `src/modules/tasks/views/TaskDetail.vue` and `src/modules/tasks/views/TaskInbox.vue` as neighbors. The file content doesn't show how they use it.

## Notes
- `taskRef` is a thin wrapper. Its docs say it returns the id's last eight characters, but the truncation itself happens in `shortRef`, not here.
- The doc comment says the result should match the backend's mail subjects. If `shortRef` changes, the displayed ref may stop matching the backend's.
