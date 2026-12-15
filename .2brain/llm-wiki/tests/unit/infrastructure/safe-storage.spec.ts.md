---
source: tests/unit/infrastructure/safe-storage.spec.ts
generated_at: 2026-12-14T14:49:15.638512+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/safe-storage.spec.ts

## Purpose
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
