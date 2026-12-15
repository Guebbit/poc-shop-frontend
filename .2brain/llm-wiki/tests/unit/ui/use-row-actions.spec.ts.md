---
source: tests/unit/ui/use-row-actions.spec.ts
generated_at: 2026-12-14T15:13:22.135358+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-row-actions.spec.ts

## Purpose
Vitest unit tests for the `useRowActions` composable (`src/ui/composables/use-row-actions.ts`), which runs every list row write through one pipeline: clear the alert, write, toast, follow up. Any failure lands in the list's alert and is never rethrown. The `runConfirmed` variant first asks the user and writes nothing on a "no".

## Key elements
- **`addMessageMock`** (via `vi.hoisted`): replaces `useNotificationsStore().addMessage` from `@guebbit/vue-toolkit` (the rest of the toolkit is preserved via `importOriginal`). Used to assert toasts.
- **`makeSink(calls)`**: builds a fake alert with `report` and `clear` spies. Both push into a shared `calls` array so tests can assert step order.
- **`beforeEach`**: installs a fresh Pinia and resets `addMessageMock`.
- **`run` tests**:
  - Order is `clear`, `write`, `toast:<success>`, `reload` (the `afterwards` callback).
  - A failed write is reported to the sink. `run` still resolves (the test uses `toBeUndefined`), with no toast and no follow-up.
  - A failed follow-up is reported after the write was already toasted.
- **`runConfirmed` tests**:
  - Calls `useDialogStore().confirm` with `{ message, color: 'error' }`.
  - Forwards the optional `link` (`{ to, label, note }`) to the dialog, and omits the `link` property when none is given.
  - On a "no", `action`, `sink.clear` and the toast are all skipped.
  - On a "yes", the full pipeline runs (`clear`, `write`, `toast`).
  - Two calls made before the first answer produce only one `confirm` call and one `action` call.

## Relationships
- Tests the `useRowActions` composable from `src/ui/composables/use-row-actions.ts`, plus the `useDialogStore` and `DialogRequest` type from the UI dialog module. Tests overwrite `confirm` on the store instance to control the answer.
- Mocks `useNotificationsStore` from `@guebbit/vue-toolkit`.
- The graph links `src/infrastructure/utils/logger.ts`, but this file doesn't import or reference it. Any link is indirect, through the composable under test.

## Notes
- `vi.hoisted` is required because `vi.mock` is hoisted above later top-level `const` declarations.
- The dialog is faked by assigning `confirm` directly on a real Pinia store, not by mocking the module.
- The double-call test shows `runConfirmed` guards against re-entry while a confirmation is pending: a second call during that time does not ask or write again.
