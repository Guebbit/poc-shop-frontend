---
source: tests/unit/infrastructure/browser-storage.spec.ts
generated_at: 2026-12-19T12:18:23.379930+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/browser-storage.spec.ts

## Purpose
Vitest unit tests for the browser-storage inventory module (imported as `@/infrastructure/browser-storage.ts`), which lists what the app stores in a browser (cookies, `localStorage`, `sessionStorage`). The tests check that the inventory is complete and consistent with the backend cookie contract and the locale files. They also check that `browserStorageFor` hides items tied to features the deployment didn't configure.

## Key elements
- **`describe('the inventory')`**
  - Every id in `BROWSER_STORAGE_ITEMS` matches a key of `BROWSER_STORAGE_NAME`, and no storage name is used twice.
  - Every cookie declared in the backend's `contracts/cookies.yaml` (parsed with `yaml`) is in the inventory under the name the backend declared. The test asserts the file has at least one cookie, so a missing or blank file can't make it pass vacuously.
  - The items cover all three kinds: `cookie`, `localStorage` and `sessionStorage`.
  - Each row has a non-empty `purpose` and `lifetime` in both English and Italian (`it.each`). The row is looked up under `browser-storage.rows.<id>` in the shared locale dictionary (the English or Italian JSON imported from `@/locales`). If it isn't there, the lookup falls back to `src/modules/<owner>/locales/<code>.json`. That fallback is skipped when `owner` is `backend` or `shell`.
- **`Dictionary`**: a local interface describing the part of a locale file the test reads.
- **`names(conditions)`**: helper that returns the ids from `browserStorageFor({ analytics, faro })`.
- **`describe('browserStorageFor')`**
  - With `analytics: false`, the result omits `analyticsConsent`, `umamiDisabled` and `faroNavigation`, and still includes `session`.
  - `faroNavigation` appears only when `faro` is true.
  - Among all items, only `faroNavigation` has `necessity === 'consent'`.

## Relationships
The dependency graph lists no neighbors for this file. At test time it imports `BROWSER_STORAGE_ITEMS`, `BROWSER_STORAGE_NAME` and `browserStorageFor` from the browser-storage module, and the shared English and Italian locale JSON through the `@/locales` alias. It also reads `contracts/cookies.yaml` and per-module locale files from disk.

## Notes
- The file reads the contract and module locale files with `readFileSync` and relative paths, so the tests assume they run from the repository root.
- A new inventory item needs an entry in `BROWSER_STORAGE_NAME` and English and Italian purpose and lifetime text. Cookies from the backend must also appear in `contracts/cookies.yaml` under the same name.
