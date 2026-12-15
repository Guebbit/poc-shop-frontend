---
source: src/infrastructure/browser-storage.ts
source_sha256: 74a4c62df99de28ffbd477a9ad333c3ca06ba480f608e1c2228c40b1a6d9e074
context_sha256: 04b47b6ca55e18030f46f3f15db828a7c082a5fbf5fff58751f6a1fb1c1ed87a
generated_at: 2026-12-14T09:56:22.343120+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/browser-storage.ts

## Purpose
Single inventory of every cookie and storage key the app leaves in a visitor's browser, including cookies set by the backend. Each item is one row, written once. The code that sets an item reads its name from here, and the privacy page (`#cookies`) renders the rows as a table. Purpose and lifetime text are not stored here. They are translation keys under `browser-storage.rows.<id>`, so wording can be edited at runtime like any other text.

## Key elements
- `BrowserStorageKind`: where an item lives (`cookie`, `localStorage`, `sessionStorage`).
- `BrowserStorageSetter`: who writes it (`backend`, `frontend`, `library`).
- `BrowserStorageNecessity`: `necessary` (exempt under ePrivacy Art. 5(3)) or `consent` (exists only after the visitor agreed).
- `BrowserStorageCondition`: `analytics` (Umami or Faro configured, so the consent banner exists) or `faro` (a Faro receiver is configured).
- `BrowserStorageItem`: the row shape. Its fields are `id`, `kind`, `setter`, `party`, `necessity`, `owner` and optional `when`.
  - `id` is a key of `BROWSER_STORAGE_NAME`. It is also the translation key suffix for `.purpose` and `.lifetime`.
  - `party` is always `'first'`.
  - `owner` says who lists the item on the privacy page: `backend`, `shell`, or the folder of a module that declares it in its own YAML file.
- `BROWSER_STORAGE_NAME`: re-export of the generated names map. It maps each id to the stored name, and the setting and reading code imports names from it.
- `SIX_MONTHS_DAYS` (183): lifetime of a remembered answer and of the guided-tour record.
- `BROWSER_STORAGE_ITEMS`: the full inventory in privacy-page display order (sign-in, choices, cart, consent-only). It is built from the generated row data with `party: 'first'` added to each row.
- `browserStorageFor({ analytics, faro })`: returns the items whose `when` is absent or whose condition is true for this deployment. This keeps the page from listing cookies the site cannot set.

## Relationships
- `docs/understand/browser-storage.md` is the companion documentation page for this module.

## Notes
- The row data comes from a generated file, built from the backend's synced cookie list and YAML rule files, so edit those sources rather than this file.
- Only first-party items are listed. A vendor widget that sets its own cookies is named on the page instead (see the antibot note).
- The legal reading of the two `necessity` values lives in the paired backend's data-protection page.
