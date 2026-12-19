---
source: tests/unit/infrastructure/browser-storage.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:43:34.948023+00:00
=======
generated_at: 2026-12-19T06:36:25.644459+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/browser-storage.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `src/infrastructure/browser-storage.ts`, the inventory of everything the app stores in a visitor's browser (cookies, `localStorage`, `sessionStorage`). Each named item has one row, with translated purpose and lifetime text shown on the privacy page. Items tied to optional features the deployment did not configure are omitted.

## Key elements
- **`describe('the inventory')`**: checks the static data:
  - Every id in `BROWSER_STORAGE_ITEMS` matches a key of `BROWSER_STORAGE_NAME`, and no name is used twice.
  - Every cookie declared in the backend contract `contracts/cookies.yaml` (parsed with `yaml`) is present, under the same name the backend declares. The test asserts the file yields at least one cookie, so a missing or blank file can't pass vacuously.
  - The items cover all three kinds: `cookie`, `localStorage`, `sessionStorage`.
  - For both English and Italian, every row has a non-empty `purpose` and `lifetime`. The row is looked up in the shared `en.json` / `it.json` locale files under `browser-storage.rows[id]`. If it is not there, the test falls back to `src/modules/<owner>/locales/<code>.json`. Items whose `owner` is `backend` or `shell` have no module fallback.
- **`names(conditions)`**: local helper that returns the ids from `browserStorageFor({ analytics, faro })`, in display order.
- **`describe('browserStorageFor')`**: checks the filtering:
  - With no analytics, `analyticsConsent`, `umamiDisabled` and `faroNavigation` are omitted, and `session` remains.
  - `faroNavigation` appears only when `faro` is true.
  - `faroNavigation` is the only item with `necessity === 'consent'`; all others are exempt.

## Relationships
No graph neighbors; this file has no tracked dependency-graph connections. It imports the unit under test (`BROWSER_STORAGE_ITEMS`, `BROWSER_STORAGE_NAME`, `browserStorageFor`) and the locale JSON files, and reads the backend cookie contract and per-module locale files from disk.

## Notes
- File paths are read relative to the working directory, so the tests must run from the repo root.
- The `Dictionary` interface and its cast only describe the part of a locale file the tests read. A missing row fails the expectations, with the item id in the message.
=======
Vitest unit tests for `src/infrastructure/browser-storage.ts`, the inventory of everything the app leaves in a browser (cookies, localStorage, sessionStorage). The tests check that the inventory is complete, matches the backend's cookie contract, has translations for the privacy page table, and drops items tied to features the deployment didn't configure.

## Key elements
- **`describe('the inventory')`**
  - Every id in `BROWSER_STORAGE_ITEMS` has a matching key in `BROWSER_STORAGE_NAME`, and no storage name is used twice.
  - Every cookie in `contracts/cookies.yaml` (parsed with `yaml`) is in the inventory under the name the backend declared. The test first asserts the contract has at least one cookie, so an empty or missing file can't make it pass.
  - The items cover all three kinds: `cookie`, `localStorage` and `sessionStorage`.
  - A parameterised test (`it.each`) over English and Italian checks that every row has a non-empty `purpose` and `lifetime`.
- **`names(conditions)`**: a local helper that returns the ids from `browserStorageFor({ analytics, faro })`.
- **`describe('browserStorageFor')`**
  - With no analytics, `analyticsConsent`, `umamiDisabled` and `faroNavigation` are left out, and `session` is kept.
  - `faroNavigation` appears only when `faro` is true.
  - Only `faroNavigation` has `necessity === 'consent'`.

## Relationships
This file has no neighbors in the dependency graph. It imports `BROWSER_STORAGE_ITEMS`, `BROWSER_STORAGE_NAME` and `browserStorageFor` from the module under test, and reads locale JSON files, `src/modules/<owner>/locales/<code>.json` and `contracts/cookies.yaml` from disk.

## Notes
- Translation lookup tries the shared dictionary first, at `browser-storage.rows.<id>`. If the row isn't there, it falls back to the owning module's locale file. Rows owned by `backend` or `shell` have no module file, so they must be in the shared dictionary.
- File reads use relative paths (`contracts/cookies.yaml`, `src/modules/...`), so the tests assume vitest runs from the repository root.
- The `Dictionary` interface and a cast describe only the part of a locale file the test reads. A missing row fails the `purpose` and `lifetime` expectations.
>>>>>>> core
