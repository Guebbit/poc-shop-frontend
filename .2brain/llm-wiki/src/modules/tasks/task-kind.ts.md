---
source: src/modules/tasks/task-kind.ts
source_sha256: 59b32a5c8aee50e1feee12c29805e13d80184ac030abcf697eb7894f47f98b15
context_sha256: bf2ef6918abe2afee65759a8e0084026d3cf72e0adf56ed1a708e5e54a6ca426
generated_at: 2026-12-14T13:00:08.407882+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/task-kind.ts

## Purpose
Maps a task kind sent by the server to its translation key. The kind is an open enum, so a newer backend may send a kind this client doesn't know. Such a kind falls back to the generic "Task" label (`task-kind.unknown`), as the notification bell does.

## Key elements
- `taskKindKey(kind: string): string` is the file's only export.
  - It returns `task-kind.<kind>` when `kind` is one of the values of the `TaskKind` enum.
  - Otherwise it returns `task-kind.unknown`.

## Relationships
- `src/modules/tasks/enums.ts` supplies `TaskKind`. Its values are the list of known kinds.
- `src/modules/tasks/index.ts`, `src/modules/tasks/views/TaskDetail.vue` and `src/modules/tasks/views/TaskInbox.vue` are graph neighbors. They are presumably the consumers that turn a task's kind into a label. The file content doesn't show how they use it.
- `src/modules/tasks/tests/task-kind.spec.ts` is the spec for this module.

## Notes
- The function takes a plain `string`, not `TaskKind`, because the server may send values outside the enum.
- The doc comment says production validation is report-only (see `isReportOnly` in the HTTP validation code), so an unknown kind reaches the screens unchanged. This function is what handles that case.
- It only builds a key. Any `task-kind.<kind>` key must exist in the translations for each enum value. Nothing in this file checks that.
