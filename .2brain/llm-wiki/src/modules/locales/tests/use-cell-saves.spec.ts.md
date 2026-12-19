---
source: src/modules/locales/tests/use-cell-saves.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T11:29:54.419766+00:00
=======
source_sha256: 494f0b1af8c59581c7d0c914c4e9edfae25ced62cab4d565bab7599040f3601c
context_sha256: ad2bda54d91f6598061f620cb1c9412d9be5c76da80259b860aaccf3a5736153
generated_at: 2026-12-19T06:19:33.148751+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/use-cell-saves.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest spec for the `useCellSaves` composable. It checks the "one write per cell at a time" rule. A held `write` stands in for a request in flight. The tests assert what a second save for the same id does while that write is pending and after it settles.

## Key elements
- `held()` — test helper that returns a promise plus `resolve` and `reject` controls, so a test decides when a write settles.
- `signIn(id)` — test helper that sets a viewer in `useSessionStore()`. It builds the viewer with `asStub<SessionViewer>({ id })`.
- `beforeEach` — installs a fresh Pinia and signs in as `'ada'`.
- Test cases in `describe('useCellSaves')`:
  - **Coalescing:** Three saves of one id send one `write`. The later calls return `undefined`. After the first resolves, `again` is called once, the first call's promise resolves to `true`, and `running` no longer has the id.
  - **Independent ids:** Different ids (`a`, `b`) each start their own write.
  - **Failure:** A rejected write calls `onFailure` once with the error and resolves to `false`. The waiting save is dropped (`again` is not called). The id is freed, so a new save is accepted.
  - **`isSettling` and `forgetFailure`:** A cell that failed and is being retried reads as not settling. It stays that way until `forgetFailure(id)` is called.
  - **Scope disposal:** A waiting save still triggers `again` after the `effectScope` that made the composable is stopped.
  - **Viewer change:** If the viewer changes (`'grace'` signs in) while a write is in flight, the waiting save's `again` is not called.

## Relationships
- Tests `useCellSaves` from `src/modules/locales/composables/use-cell-saves.ts`. It uses `save`, `running`, `isSettling` and `forgetFailure`.
- Uses `asStub` from `tests/support/stub.ts` to build a partial `SessionViewer`.
- Also imports `useSessionStore` and `SessionViewer` from the session module and uses Pinia to simulate sign-in and a change of user. Neither is a graph neighbor.

## Notes
- `save` returns a promise for the write that actually starts. It returns `undefined` when the id is already running, so tests use `running!` to assert on the first call.
- The result is `true` when the write landed and `false` when it failed.
- Tests return their promises rather than using `async`/`await`.
>>>>>>> core
