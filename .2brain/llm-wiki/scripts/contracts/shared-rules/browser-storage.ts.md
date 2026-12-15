---
source: scripts/contracts/shared-rules/browser-storage.ts
source_sha256: 5b5b97b51b443cb0fcca427ec19e6c01ac5fd9cf1eacc46dc7d638ef49ea91e4
context_sha256: 5f9e36077007c26ae5cba1710bc61b6eee16f55fd777a19b92e8a7148fbba263
generated_at: 2026-12-14T09:31:49.250031+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/shared-rules/browser-storage.ts

## Purpose
Builds the merged browser-storage inventory (the data behind the privacy page's table) from three sources: the backend's cookies, the shell's own rows, and each module's own rows. It is pure (no filesystem access), so tests can exercise every error path directly.

## Key elements
- `STORAGE_GROUPS` — the ordered group names `['sign-in', 'choices', 'cart', 'consent']`, matching the order the privacy table displays them. Rows name a group, never a numeric position, so modules cannot collide on ordering.
- `buildBrowserStorage(shell, modules, synced)` — merges all sources and returns a `BrowserStorageDocument`.
  - Backend cookies are added first with owner `backend`, each forced into the `sign-in` group.
  - Shell rows are added next with owner `shell`.
  - Module rows follow, one module at a time, with the module folder name as owner.
  - Rows are stably sorted by group index, then the internal `group` field is dropped.
- `BrowserStorageDocument` — the result type: `items` (rows in display order) and `names` (stored name by row id).
- `InventoryRow` (not exported) — the row shape: `id`, `name`, `setter` (`backend`/`frontend`/`library`), `kind` (`cookie`/`localStorage`/`sessionStorage`), `necessity` (`necessary`/`consent`), optional `when` (`analytics`/`faro`), and `owner`.
- `Unplaced` (not exported) — a row before placement: everything but `id` and `owner`, plus `group`.

## Relationships
- Imports the types `BrowserStorageRules` and `SyncedCookies` from `./rules` (`scripts/contracts/shared-rules/rules.ts`). These define the parsed shapes of the shell and module rules inputs and of the synced backend cookies.
- `tests/unit/scripts/contracts/shared-rules.spec.ts` is the unit test for it. The "pure, no filesystem" design lets it check the refusals.

## Notes
- Within a group, order is: backend cookies, then shell rows, then modules, in the order `modules` is iterated. This relies on `toSorted` being stable.
- It throws an `Error` in three cases:
  - An id collides with a backend cookie (`<id> is also a backend cookie`).
  - An id is declared by two other sources (`declared by both X and Y`).
  - Two rows share a stored `name`.
- A cookie newly added in the backend appears as a `sign-in` row automatically, with no placement needed.
- Backend rows copy only `name`, `setter`, `kind` and `necessity` from the synced cookie. Any `when` is not carried over.
- The duplicate-name check runs across all rows regardless of `kind`, so a cookie and a localStorage entry with the same name are also refused.
