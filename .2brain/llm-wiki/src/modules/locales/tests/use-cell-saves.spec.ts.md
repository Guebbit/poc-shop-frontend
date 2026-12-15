---
source: src/modules/locales/tests/use-cell-saves.spec.ts
generated_at: 2026-12-14T11:29:54.419766+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/use-cell-saves.spec.ts

## Purpose
Vitest spec for the `useCellSaves` composable. It checks the rule of one write per cell at a time: while a write is in flight, further saves of the same id are not started, and what happens after the write settles. A deferred "held" write stands in for the in-flight request.

## Key elements
- `held()` — test helper wrapping `Promise.withResolvers`. It returns `{ promise, resolve, reject }`, so a test decides when a write settles.
- `signIn(id)` — sets a stub viewer (id only) on `useSessionStore`.
- `beforeEach` — installs a fresh Pinia and signs in `'ada'`.
- Test cases in `describe('useCellSaves')`:
  - Two extra saves of one id while a write is running return `undefined`. `write` is called once. After it settles, the first save resolves `true`, `again` is called once, and `running` no longer has the id.
  - Different ids (`a`, `b`) each start their own write.
  - On failure the save resolves `false` and `onFailure` gets the error. The waiting save is dropped, so `again` is not called. The id is freed and can be saved again.
  - `isSettling(id)` is `false` after a failure and while the retry runs. It becomes `true` again after `forgetFailure(id)`. The test title says this lasts "until its text changes".
  - A waiting save still runs `again` after the effect scope that created the composable is stopped.
  - A waiting save does not run `again` if a different viewer (`'grace'`) signs in before the write settles.

## Relationships
- Tests `useCellSaves` from `src/modules/locales/composables/use-cell-saves.ts`. It uses `save(id, { write, again, onFailure })`, `running`, `isSettling` and `forgetFailure`.
- Uses `asStub` from `tests/support/stub.ts` to build a partial `SessionViewer`.
- Also imports `useSessionStore` and the `SessionViewer` type from the session module (`@/infrastructure/session.ts`), which is not a graph neighbor. The viewer identity set through the store is what the last test relies on.

## Notes
- `save` returns a promise only for the call that starts the write. Calls made while a write is in flight return `undefined`, so the tests assert on the first call's promise and use `running!`.
- Tests return promises instead of using `async/await`.
