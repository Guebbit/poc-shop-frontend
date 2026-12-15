---
source: src/modules/site/components/PrivacyChecklist.vue
source_sha256: e7d9770d456f9715745d0d596562702ad5e3bfc7c57a4fe0e41c10d9803a0cdb
context_sha256: 223e02502182674a532833b82864e99453d114f4fc060f5b55db40402786d9bc
generated_at: 2026-12-14T12:46:51.472701+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/components/PrivacyChecklist.vue

## Purpose
Renders the list shown in the red box of the privacy page. The list tells the operator which legal texts they still have to write. It starts with the items that apply to every tier. Other modules add their own items through a slot, so a build without a module doesn't list that module's items.

## Key elements
- **Named component block**: a plain `<script>` block that sets `name: 'PrivacyChecklist'`. This gives the component a stable name for devtools and `<KeepAlive>`. It is needed because `<script setup>` can't declare a name.
- **`ITEMS`**: a `LegalChecklistText[]` with bilingual (`en` and `it`) entries. Each entry describes a text to write and is not the text itself. The three entries cover:
  - the right to complain to the data-protection authority;
  - the usage statistics the consent banner asks about;
  - the crash reports sent from the browser.
- **`contributions`**: the result of `useSlot('privacy-sections')`, which returns the components other modules have registered for that slot. Each one supplies one or more list items.
- **Template**: a `<ul data-test="privacy-checklist">`. It renders one `LegalChecklistItem` per entry in `ITEMS`, then one dynamic `<component :is>` for each entry in `contributions`.

## Relationships
- **`src/modules/site/views/PrivacyPage.vue`**: the neighboring view in the dependency graph. It is the privacy page that holds this checklist in its red box.

## Notes
- The built-in items are the ones true on every tier, because the consent banner and the crash reports run everywhere.
- Contributed components are rendered directly inside the `<ul>`. They should therefore produce `<li>` items, such as `LegalChecklistItem`.
- Built-in items use the array index as their `key`. Contributed ones use `'c-' + index`, which keeps the two groups from colliding.
