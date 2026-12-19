---
source: tests/unit/ui/use-row-actions.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:13:22.135358+00:00
=======
generated_at: 2026-12-19T06:49:27.512224+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-row-actions.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the `useRowActions` composable (`src/ui/composables/use-row-actions.ts`). The composable is the single pipeline for list row writes: clear the alert, run the write, toast, then follow up. Any failure is reported into the alert and never rethrown. The `runConfirmed` variant asks first and writes nothing on a "no".

## Key elements
- **`addMessageMock`**: created with `vi.hoisted`. It replaces `useNotificationsStore().addMessage` from `@guebbit/vue-toolkit`, and the rest of the toolkit stays real through `importOriginal`.
- **`makeSink(calls)`**: builds the alert sink, with `report` and `clear` spies. Each spy pushes a string onto a shared `calls` array, so tests can assert the exact order of steps.
- **`beforeEach`**: sets a fresh Pinia and resets `addMessageMock`.
- **`describe('run')`**:
  - The order is `clear`, `write`, `toast:<success>`, then the `afterwards` follow-up (for example `reload`).
  - A failed write is passed to `sink.report`. There is no toast and no follow-up, and `run` still resolves (asserted with `toBeUndefined`).
  - A failed follow-up is also reported, and the write's toast still happens first.
- **`describe('runConfirmed')`**:
  - It calls `useDialogStore().confirm` with `{ message, color: 'error' }`.
  - It adds `link` to the request only when one was given. Otherwise the property is absent.
  - On a "no", it runs no action, does not call `clear`, and shows no toast.
  - On a "yes", it runs the full pipeline: `clear`, `write`, `toast`.
  - Two calls made before the first answer produce one confirm and one action.

## Relationships
- Tests `useRowActions` from the composable at `src/ui/composables/use-row-actions.ts` (imported through the `@/ui/composables/use-row-actions.ts` alias).
- Overwrites `confirm` on the store returned by `useDialogStore()` and imports the `DialogRequest` type, both from the `@/ui/dialog.ts` module.
- Mocks `useNotificationsStore` from `@guebbit/vue-toolkit`.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file does not import or reference it.

## Notes
- `vi.hoisted` is needed because `vi.mock` is hoisted above later top-level `const`s.
- The dialog's `confirm` is replaced directly on the store instance in each test, instead of mocking the module.
- The double-call test pins down the guard against duplicate confirmation and duplicate writes while the first confirm is pending.
>>>>>>> core
