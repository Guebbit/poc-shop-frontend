---
source: src/modules/tasks/views/TaskDetail.vue
source_sha256: d6466b772268b022863968c498ef707c73b345cdb31cbac6363e76ead3cdfe51
context_sha256: 939c6716bafe465920ca102bbfcddb8a1f8a06e031751cbcb8c60d2fd3cda0ce
generated_at: 2026-12-14T13:04:12.849814+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/views/TaskDetail.vue

## Purpose
The staff-facing detail page for a single task. It shows the task's subject, kind, reference, status, deadline, sender or linked record, and assignment. It also shows the status actions the server offers, the staff note thread with a composer, and a list of earlier tasks about the same record. Every action answers with the updated task, which the page swaps in rather than re-reading.

## Key elements
- **Component name `TaskDetailPage`**: set in a separate plain `<script>` block, because `<script setup>` cannot declare a name. It gives devtools and `<KeepAlive>` a stable name.
- **`taskId`**: computed from `route.params.id`. A `watch` with `immediate: true` calls `store.loadTask(id)` and sends failures to `onMissing`. That handler is `useMissingRecord()`, which shows the shell's Error page on a 404 or 403.
- **`task`**: taken from the tasks store with `storeToRefs`. All template sections render only when it is set.
- **`useRowActions` / `useBlockingError`**: `handle(move, success)` runs a store action through `run` and shows a toast. Errors appear in an `InlineErrorAlert` at the top of the page (`data-test="task-action-error"`).
- **`recordLink`**: computed. It resolves a link to the task's record with `recordRouteOf(link.type)` and `linkIfRouted`. If no staff page is registered for that record type, the record shows as plain text.
- **`heldByOther`**: true when the task has an assignee other than the viewer. The take button then reads "take over" instead of "take".
- **`draft` / `handleNote`**: the note composer state. `handleNote` trims the draft, calls `store.addNote`, then clears the draft. The add button is disabled while the trimmed draft is empty, and the textarea has a 5000-character limit.
- **`actionSize`**: from `useTouchFriendlySize()`. Buttons are small with a mouse and large under touch.
- **`historyTo`**: from `useHistoryLink`. It is the audit log filtered to this task, and the History button shows only when it is defined.
- **Action buttons**: each shows only when the matching flag in `task.actions` is set. The flags are `assign`, `unassign`, `resolve`, `markSpam`, `reopen` and `note`. The assign button also requires that the viewer is not already the assignee. It assigns the task to `session.viewer?.id`. The History button is gated on `historyTo` instead.
- **Template cards**:
  - The main card shows the status chip, the due chip (error color when `overdue`), the visitor email, the message, the record link and the assignee.
  - The thread card lists the notes and holds the composer.
  - The earlier-tasks card lists `earlierTasks` with links to `TaskDetail`.

## Relationships
- `src/modules/tasks/store.ts`: `useTasksStore` provides `task`, `loadTask`, `assign`, `unassign`, `resolve`, `markSpam`, `reopen` and `addNote`.
- `src/modules/tasks/task-ref.ts`: `taskRef` formats the `#` reference shown under the title.
- `src/modules/tasks/task-kind.ts`: `taskKindKey` gives the i18n key for the kind label.
- `src/modules/tasks/record-routes.ts`: `recordRouteOf` maps a link's record type to a registered staff route name.
- `src/modules/tasks/tests/detail-view.spec.ts`: the view's spec. The `data-test` attributes (`task-detail`, `task-take`, `task-note-add` and so on) are the hooks it can target.
- `tests/support/e2e/design-capture.ts`: the e2e design-capture support file, which is also a graph neighbor of this view.

## Notes
- The page never re-fetches after an action. The store holds the server's answer, so the displayed task changes only through the store.
- The note list uses the array index as its key, in the form `'note-' + index`.
- Translation keys come from several namespaces: `task-detail-page.*`, `tasks-page.*`, `task-link.<type>` and `generic.*`. Status labels are built dynamically as `tasks-page.status-${status}`.
