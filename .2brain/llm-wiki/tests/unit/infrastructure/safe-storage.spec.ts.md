---
source: tests/unit/infrastructure/safe-storage.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:49:15.638512+00:00
=======
generated_at: 2026-12-19T06:39:56.092600+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/safe-storage.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `src/infrastructure/utils/safe-storage.ts`. They check that JSON can be written to and read from Web Storage (`localStorage` or `sessionStorage`), and that damaged text or blocked storage gives "nothing saved" (`undefined`) instead of a thrown error.

## Key elements
- `beforeEach`: clears both `localStorage` and `sessionStorage` before every test.
- **Round trip**: `writeJson('session', 'k', {a: 1})` is read back by `readJson('session', 'k')`. The same key read from `'local'` is `undefined`, so each area is isolated.
- **Undefined removes the key**: `writeJson('local', 'k')` with no value removes the stored key, so `localStorage.getItem('k')` returns nothing.
- **Damaged text**: invalid JSON (`'{nope'`) gives `undefined` from both `readJson` and `parseJsonSafe`.
- **Blocked storage**: `Storage.prototype.getItem` and `setItem` are mocked to throw. `readJson` returns `undefined` and `writeJson` does not throw.
- **Prefix removal**: `removeByPrefix('session', 'draft:')` removes `draft:1` and leaves `other`.

## Relationships
- Imports `parseJsonSafe`, `readJson`, `removeByPrefix` and `writeJson` from the `@/infrastructure/utils/safe-storage.ts` alias, which is the only module under test.
- The graph lists no other neighbors.

## Notes
- Storage areas are named with the string literals `'local'` and `'session'`.
- The blocked-storage test calls `vi.spyOn` on `Storage.prototype` and never restores the spies in this file. That is only safe if the Vitest config restores mocks between tests (for example `restoreMocks`). Otherwise the mocks could leak into later tests, since the file does not call `vi.restoreAllMocks()`. The config is not visible here.
- It depends on a DOM-like environment that provides `localStorage` and `sessionStorage`.
=======
Vitest unit tests for `src/infrastructure/utils/safe-storage.ts`. They check that JSON can be written to and read from Web Storage. They also check that damaged text and blocked or full storage give "nothing saved" (`undefined`) instead of throwing.

## Key elements
- **`beforeEach`**: clears `localStorage` and `sessionStorage` so tests don't affect each other.
- **Round trip test**: `writeJson('session', 'k', { a: 1 })` is read back by `readJson('session', 'k')`. The same key read from `'local'` is `undefined`, so the storage area is respected.
- **Undefined removes key**: `writeJson('local', 'k')` with no value removes the key, so `localStorage.getItem('k')` returns a null value.
- **Damaged text**: invalid JSON (`'{nope'`) gives `undefined` from both `readJson` and `parseJsonSafe`.
- **Blocked storage**: `Storage.prototype.getItem` and `setItem` are mocked with `vi.spyOn` to throw (the errors are "blocked" and "full"). `readJson` then returns `undefined`, and `writeJson` does not throw.
- **Prefix removal**: `removeByPrefix('session', 'draft:')` removes `draft:1` and leaves `other`.

## Relationships
It imports `parseJsonSafe`, `readJson`, `removeByPrefix` and `writeJson` from the module under test, `safe-storage.ts` (imported through the `@/infrastructure/utils/` alias). The dependency graph lists no other neighbors.

## Notes
- Storage areas are named by the strings `'local'` and `'session'`.
- The blocked-storage test uses `vi.spyOn` but the file has no `vi.restoreAllMocks()` call. The mocks may persist into later tests unless the Vitest config restores them. The prefix test runs after it and uses `sessionStorage`, so it depends on that config or on the mock not affecting its calls.
>>>>>>> core
