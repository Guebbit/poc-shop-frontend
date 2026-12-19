---
source: tests/unit/infrastructure/safe-storage.spec.ts
generated_at: 2026-12-19T12:21:49.223062+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/safe-storage.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/utils/safe-storage.ts`. They check that JSON can round-trip through Web Storage, and that damaged text or blocked storage gives "nothing saved" (`undefined`) and never throws.

## Key elements
- `beforeEach`: clears `localStorage` and `sessionStorage` so each test starts clean.
- **Round-trip test**: `writeJson('session', 'k', {a: 1})` reads back with `readJson('session', 'k')`. The `'local'` area returns `undefined` for the same key, so the area argument is respected.
- **Undefined removes the key**: calling `writeJson('local', 'k')` with no value deletes the stored key. `localStorage.getItem('k')` is then `null`.
- **Damaged text**: invalid JSON (`'{nope'`) gives `undefined` from both `readJson` and `parseJsonSafe`.
- **Blocked storage**: `Storage.prototype.getItem` and `setItem` are mocked to throw (`'blocked'` and `'full'`). `readJson` returns `undefined` and `writeJson` does not throw.
- **Prefix removal**: `removeByPrefix('session', 'draft:')` removes `draft:1` and leaves `other`.

## Relationships
It imports `parseJsonSafe`, `readJson`, `removeByPrefix` and `writeJson` from the module under test, `safe-storage.ts` in `src/infrastructure/utils/`. It has no graph neighbors.

## Notes
- Storage areas are named by the strings `'local'` and `'session'`. They map to `localStorage` and `sessionStorage`.
- The blocked-storage test uses `vi.spyOn(Storage.prototype, ...)` and nothing in the file restores the spies. Whether they are restored depends on the Vitest config (for example `restoreMocks`), which this file doesn't show.
