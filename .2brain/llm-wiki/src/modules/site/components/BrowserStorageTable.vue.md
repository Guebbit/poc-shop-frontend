---
source: src/modules/site/components/BrowserStorageTable.vue
source_sha256: d0a7767f0ab62721b730e1660739c3078367e9a7d9a8ceb64573f01fc36f1d58
context_sha256: 0a141af22584ccf80ffa06af2e9c9cd5b7cd229e6979b9fc62504d4991a33d33
generated_at: 2026-12-14T12:46:21.282341+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/components/BrowserStorageTable.vue

## Purpose
Renders the "Cookies and storage" section (`#cookies`) of the privacy page. It lists every cookie and storage key the app leaves in the browser, one table row each, generated from code (`src/infrastructure/browser-storage.ts`) rather than written as placeholder text. Because it is real content, it stays when the operator replaces the placeholder text above it.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'BrowserStorageTable'`. It gives the component a stable name for devtools and `<KeepAlive>`, which `<script setup>` cannot declare.
- **`items`**: the result of `browserStorageFor({ analytics, faro })`, filtered to `owner === 'shell'`.
  - `analytics` comes from `isAnalyticsConsentEnabled()`.
  - `faro` is true when `readFaroConfig()` returns something other than `undefined`.
  - Items tied to analytics or crash reports are left out when the site configured neither. The page therefore never lists a cookie the site cannot set.
- **`contributions`**: `useSlot('privacy-storage')`. It holds the row groups that other modules contribute.
- **Template**:
  - A `<section id="cookies" data-test="browser-storage">` containing a title and intro.
  - A `v-table` (with `v-focusable-scroll`, labelled with the section title) with seven column headers: name, kind, setter, party, purpose, lifetime, necessity.
  - A `<tbody>` of `BrowserStorageRow` components for the shell's items.
  - One dynamic `<component>` per slot contribution, each expected to render its own `<tbody>`.
- All visible text uses `browser-storage.*` i18n keys through `useI18n`.

## Relationships
- **`src/modules/site/views/PrivacyPage.vue`**: hosts this section on the privacy page.
- **`src/modules/site/index.ts`**: the site module's entry point and a graph neighbor. The file doesn't show how the two connect.
- **`src/modules/site/tests/browser-storage-table.spec.ts`**: the spec for this component.

## Notes
- This component owns only the shell's rows, which are defined in `shared/rules/browser-storage.yaml`. Every other row belongs to the module that sets it and arrives through the `privacy-storage` slot. A build without that module lists nothing of its storage.
- The purpose and lifetime cells are translation keys, so admins can override them at runtime like any other text.
- `items` is computed once at setup and isn't reactive. Changes to the analytics or Faro configuration after setup won't update the table.
- Besides the data and slot sources above, the component imports `BrowserStorageRow` (renders each row) and the `vFocusableScroll` directive from `@/ui`.
