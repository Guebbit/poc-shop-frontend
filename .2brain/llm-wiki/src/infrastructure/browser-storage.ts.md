---
source: src/infrastructure/browser-storage.ts
source_sha256: 74a4c62df99de28ffbd477a9ad333c3ca06ba480f608e1c2228c40b1a6d9e074
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:01:07.076552+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/browser-storage.ts

## Purpose
Single inventory of every cookie and storage key the app leaves in a visitor's browser. Each item is one row, written once. The code that sets an item reads its name from here, and the privacy page (`#cookies`) renders the rows as a table. Cookies set by the backend are listed too, because the visitor's browser holds them all the same. The purpose and lifetime text for each row is not stored here. It lives in translation keys `browser-storage.rows.<id>.purpose` and `.lifetime`, so a site can edit the wording at runtime.

## Key elements
- `BrowserStorageKind`: where an item is kept (`'cookie'`, `'localStorage'` or `'sessionStorage'`).
- `BrowserStorageSetter`: who writes it (`'backend'`, `'frontend'` or `'library'`).
- `BrowserStorageNecessity`: `'necessary'` items are exempt from consent (ePrivacy Art. 5(3)). `'consent'` items exist only after the visitor agreed.
- `BrowserStorageCondition`: `'analytics'` (Umami or Faro is configured, so the consent banner exists) or `'faro'` (a Faro receiver is configured).
- `BrowserStorageItem`: the row shape. Its fields are:
  - `id`, a key of `BROWSER_STORAGE_NAME`.
  - `kind`, `setter` and `necessity`.
  - `party`, always `'first'`.
  - `owner`: `backend`, `shell`, or the folder of the module that declares the item.
  - `when?`, an optional condition.
- `BROWSER_STORAGE_NAME`: re-export of `BROWSER_STORAGE_NAMES` from the generated data. Code that sets or reads an item imports its name from here, so the list cannot drift from what the browser holds.
- `SIX_MONTHS_DAYS` (`183`): lifetime of a remembered answer and of the guided-tour record.
- `BROWSER_STORAGE_ITEMS`: the full inventory in privacy-page order. That order is sign-in, then choices, then cart, then consent-only items. It is built from `BROWSER_STORAGE_DATA`, with `party: 'first'` added to every row.
- `browserStorageFor({ analytics, faro })`: returns only the items whose `when` condition holds in this deployment. Items with no `when` are always included. The page therefore never lists a cookie the site cannot set.

## Relationships
This file has no graph neighbors. Its data comes from a generated companion module, and the module doc describes its consumers (the code that sets each item and the privacy page's `#cookies` table).

## Notes
- Do not hand-edit the inventory here. The rows are mapped from generated data.
- A third-party vendor widget that sets its own cookies is not listed. It is named on the page instead (see the antibot note), which is why `party` is only `'first'`.
