---
source: tests/unit/ui/use-row-actions.spec.ts
generated_at: 2026-12-19T12:35:09.340686+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-row-actions.spec.ts

## Purpose
Vitest unit spec for the `useRowActions` composable (`src/ui/composables/use-row-actions.ts`). It checks the shared pipeline behind every list's row write: clear the alert, write, toast, follow up. A failure at any step goes to the alert and is never rethrown. The confirmed variant must write nothing when the user answers "no".

## Key elements
- **`addMessageMock`**: created with `vi.hoisted` so it exists when the `vi.mock` factory runs. `vi.mock` replaces `useNotificationsStore` from `@guebbit/vue-toolkit` with `{ addMessage: addMessageMock }` and keeps the rest of the module via `importOriginal`.
- **`makeSink(calls)`**: builds a fake alert with `report` and `clear` spies. Each spy pushes an entry to the shared `calls` array so tests can assert the order of steps.
- **`beforeEach`**: installs a fresh Pinia with `setActivePinia(createPinia())` and resets `addMessageMock`.
- **`describe('run')`** covers three cases:
  - The order is `clear`, `write`, `toast`, then `reload`.
  - A failed write is reported to the alert. The test checks that there is no toast and no `afterwards` call, and that the `run` promise resolves (`toBeUndefined`) instead of rejecting.
  - A failed `afterwards` is reported too, after the success toast has already fired.
- **`describe('runConfirmed')`** covers five cases:
  - It calls `confirm` with `{ message, color: 'error' }`.
  - It passes `link` through to the dialog when one is given. Otherwise the request has no `link` property.
  - On "no", nothing runs. The action, the alert `clear` and the toast are all skipped.
  - On "yes", the full pipeline runs in the order `clear`, `write`, `toast`.
  - Two calls made before the first answer produce one `confirm` and one `action`.

## Relationships
- Tests `useRowActions` from `src/ui/composables/use-row-actions.ts`.
- Replaces the `confirm` method of the dialog store (`useDialogStore`, with the `DialogRequest` type, both imported from `@/ui/dialog.ts`) with stubs.
- Mocks `useNotificationsStore` from `@guebbit/vue-toolkit`.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file does not import or call it.

## Notes
- The double-call test shows that `runConfirmed` guards against concurrent invocations. The test does not show how the composable does this.
- The `link` test checks absence with `not.toHaveProperty('link')`. It does not check for `link: undefined`.
