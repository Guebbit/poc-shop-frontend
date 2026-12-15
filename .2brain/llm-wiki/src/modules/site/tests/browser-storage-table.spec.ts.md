---
source: src/modules/site/tests/browser-storage-table.spec.ts
generated_at: 2026-12-14T12:47:33.537609+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/browser-storage-table.spec.ts

## Purpose
Vitest spec for `BrowserStorageTable`, the privacy page's "Cookies and storage" section. It checks that the component lists one row per item the shell itself sets and that it renders extra `<tbody>` blocks contributed by modules through the `privacy-storage` slot.

## Key elements
- **`mountTable(slots = {})`**: mounts `BrowserStorageTable` with the Vuetify plugin and provides `slots` under `SLOTS_KEY`, which simulates module contributions.
- **Hoisted flags `analytics` / `faro`**: mutable `{ value: boolean }` holders. They drive the mocked `isAnalyticsConsentEnabled()` and `readFaroConfig()`. The latter returns `{ url: 'https://faro.test' }` when `faro.value` is true and `undefined` otherwise. `beforeEach` resets both to `false`.
- **`vue-i18n` mock**: `useI18n().t` returns the key itself. If parameters are passed, it appends their JSON. Assertions can therefore match translation keys directly.
- **Tests**:
  - Renders `section#cookies`, and the `storage-row-toursSeen` row contains the `toursSeen` name plus the `browser-storage.rows.toursSeen.purpose` and `.lifetime` keys.
  - With no module contributions, the module-owned rows `storage-row-session` and `storage-row-guestCart` are absent.
  - `storage-row-analyticsConsent` and `storage-row-faroNavigation` appear only when analytics consent and Faro config are enabled. Both are absent by default.
  - Two `privacy-storage` contributions render, giving three `<tbody>` elements in total (the shell's plus two). Both contributed rows are found.

## Relationships
- Tests `src/modules/site/components/BrowserStorageTable.vue`, the only graph neighbor. The spec mounts it with the Vuetify plugin and a provided slots object.
- The spec also imports and mocks modules outside the graph neighbors: `SLOTS_KEY` and `Slots` from `@/kernel/slots.ts`, Vuetify from `@/ui/vuetify`, and mocks for the analytics-consent and observability config modules. The component evidently reads these to decide whether to show the consent and Faro rows.

## Notes
- Rows are located by `data-test="storage-row-<name>"`. Contributed test rows follow the same naming (`storage-row-from-a`, `storage-row-from-b`).
- The "after the shell rows" test only counts `<tbody>` elements and checks that the contributed rows exist. It does not assert their order.
- Slot contributions are plain inline-template components (`{ template: '<tbody>…</tbody>' }`).
