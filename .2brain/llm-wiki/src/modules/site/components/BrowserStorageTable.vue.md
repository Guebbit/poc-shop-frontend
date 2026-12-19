---
source: src/modules/site/components/BrowserStorageTable.vue
source_sha256: d0a7767f0ab62721b730e1660739c3078367e9a7d9a8ceb64573f01fc36f1d58
context_sha256: 0a141af22584ccf80ffa06af2e9c9cd5b7cd229e6979b9fc62504d4991a33d33
generated_at: 2026-12-19T11:44:22.267125+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/components/BrowserStorageTable.vue

## Purpose
Renders the "Cookies and storage" section (`#cookies`) of the privacy page. It lists every cookie and storage key the app leaves in the browser, one table row each, generated from `src/infrastructure/browser-storage.ts`. Because it is generated from code, it stays when the operator replaces the placeholder privacy text above it. The purpose and lifetime cells are translation keys, so admins can override them at runtime like any other text.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'BrowserStorageTable'`. It gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`items`**: the result of `browserStorageFor({ analytics, faro })`, filtered to `owner === 'shell'`.
  - `analytics` comes from `isAnalyticsConsentEnabled()`.
  - `faro` is true when `readFaroConfig()` returns something other than `undefined`.
  - Items tied to analytics or crash reports are left out when the site configures neither, so the page never lists a cookie the site can't set.
- **`contributions`**: `useSlot('privacy-storage')`. It holds the `<tbody>` blocks that other modules contribute.
- **Template**:
  - A `<section id="cookies" data-test="browser-storage">` with a title and intro, both from `browser-storage.*` i18n keys.
  - A `v-table` with seven column headers: name, kind, setter, party, purpose, lifetime and necessity.
  - A first `<tbody>` with one `BrowserStorageRow` per shell item.
  - One `<component :is>` per slot contribution.
- **`v-focusable-scroll`**: applied to the table, labelled with the section title.

## Relationships
- **`src/modules/site/views/PrivacyPage.vue`**: the page that hosts this section. The comments say it sits below the placeholder content.
- **`src/modules/site/index.ts`**: the site module's entry point and a graph neighbour. The file itself doesn't show how the two connect.
- **`src/modules/site/tests/browser-storage-table.spec.ts`**: the spec for this component.

## Notes
- The component only owns the shell's rows. Every other module supplies its own `<tbody>` through the `privacy-storage` slot, so a build without a module lists none of that module's storage.
- The shell's rows are defined in `shared/rules/browser-storage.yaml`.
- The `items` list is computed once at setup and isn't reactive.
