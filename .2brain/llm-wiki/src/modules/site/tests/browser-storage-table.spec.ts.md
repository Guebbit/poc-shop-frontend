---
source: src/modules/site/tests/browser-storage-table.spec.ts
source_sha256: 4c230ef3248a734cdb2b4a61b5822dc7fd2e98fd78820e6b9d678f51482cdb51
context_sha256: ca23aa50a33081efeb3c701d2b211b85b1f2f23bba203d1d7fb78318e938f35b
generated_at: 2026-12-19T11:45:00.162423+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/browser-storage-table.spec.ts

## Purpose
Vitest spec for `BrowserStorageTable`, the privacy page's "Cookies and storage" section. It checks that the component renders one row per item the shell itself sets. It also checks that the consent rows depend on configuration, and that modules can add their own `<tbody>` blocks through the `privacy-storage` slot.

## Key elements
- **`mountTable(slots)`** mounts `BrowserStorageTable` with the Vuetify plugin. It provides `slots` under `SLOTS_KEY`, defaulting to `{}`.
- **Hoisted state (`analytics`, `faro`)** holds mutable flags. `beforeEach` resets both to `false`.
- **`vue-i18n` mock** makes `useI18n().t` return the key. If parameters are given, it appends their JSON. Cell text can therefore be asserted as translation keys.
- **`isAnalyticsConsentEnabled` mock** reads `analytics.value`.
- **`readFaroConfig` mock** returns `{ url: 'https://faro.test' }` when `faro.value` is true, and `undefined` otherwise.
- **Test cases:**
  - The component renders `section#cookies`. The `storage-row-toursSeen` row shows its name plus the `browser-storage.rows.toursSeen.purpose` and `.lifetime` keys.
  - With no module contributions, `storage-row-session` and `storage-row-guestCart` are absent.
  - `storage-row-analyticsConsent` is absent by default. It appears once analytics is enabled and Faro is configured, and `storage-row-faroNavigation` appears with it.
  - Two components under `'privacy-storage'` each render a `<tbody>`, giving 3 `<tbody>` elements in total. Rows `storage-row-from-a` and `storage-row-from-b` are both present.

## Relationships
- Tests `src/modules/site/components/BrowserStorageTable.vue`, which the spec mounts directly.
- Its other imports (the Vuetify plugin, the slots key and type, and the two mocked consent and observability modules) are not graph neighbors, so they are not described further here.

## Notes
- Rows are located by `data-test="storage-row-<name>"`. Module-contributed rows follow the same convention.
- The tbody count of 3 is one shell `<tbody>` plus the two contributed ones. The "after the shell rows" ordering in the test title is not asserted by position.
- Enabling only one of the analytics and Faro flags is never tested. The consent test sets both together.
