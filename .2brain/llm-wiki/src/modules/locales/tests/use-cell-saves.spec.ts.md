---
source: src/modules/locales/tests/use-cell-saves.spec.ts
generated_at: 2026-12-19T11:28:40.663768+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/use-cell-saves.spec.ts

## Purpose
Vitest spec for the `useCellSaves` composable. It checks the "one write per cell at a time" rule: a held `write` stands in for an in-flight request, and the tests assert what a second `save` for the same id does while that request is pending and after it settles.

## Key elements
- `held()`: helper that returns a promise with `resolve` and `reject` controls. A test uses it to decide when a write settles.
- `signIn(id)`: helper that sets a stub `SessionViewer` (id only) on `useSessionStore()`.
- `beforeEach`: installs a fresh Pinia and signs in as `'ada'`.
- Test cases in `describe('useCellSaves')`:
  - **Coalescing:** repeated saves of one id while a write is running return `undefined`. Only one `write` is called. After it resolves, `again` is called once, `save` resolves to `true`, and `running` no longer has the id.
  - **Independent ids:** saves for different ids both start and both call `write`.
  - **Failure:** the first save resolves to `false` and `onFailure` receives the error. The waiting save is dropped, so `again` is not called. The id is freed and can be saved again.
  - **Settling:** `isSettling(id)` is `false` after a failure and stays `false` during a retry. It returns to `true` after `forgetFailure(id)`. The test name ties this to the cell's text changing.
  - **Disposed scope:** a waiting save still runs `again` after the `effectScope` that made the composable is stopped.
  - **Viewer change:** if a different viewer signs in (`'grace'`) while a write is in flight, the waiting save's `again` is not run.

## Relationships
- Tests `useCellSaves` from `src/modules/locales/composables/use-cell-saves.ts`. The API used is `save(id, { write, again, onFailure })`, `running`, `isSettling` and `forgetFailure`.
- Uses `asStub` from `tests/support/stub.ts` to build a partial `SessionViewer`.
- Also imports `useSessionStore` and the `SessionViewer` type from the session module (`@/infrastructure/session.ts`). The viewer identity is what the last test changes.

## Notes
- `save` returns `undefined` when it is queued behind a running write. When it starts a write, it returns a promise of a boolean (`true` landed, `false` failed).
- Tests return promises instead of using `async`/`await`.
