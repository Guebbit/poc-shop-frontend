---
source: src/modules/inventory/components/InventoryTermsItem.vue
generated_at: 2026-12-19T11:24:54.629524+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/InventoryTermsItem.vue

## Purpose
A small Vue component that supplies the inventory module's entry for the red box on the terms page: the preorder limit. It is contributed to the `terms-sections` slot as a list item, so a build without the `inventory` module shows none of it. The component only describes what text the operator must write. It does not contain the legal text itself.

## Key elements
- `TEXT` (constant, typed `LegalChecklistText`): bilingual placeholder strings (`en`, `it`). Both mark that legal text is needed and say to describe the preorder limit.
- Template: renders a single `<LegalChecklistItem :text="TEXT" />`.
- The file uses `<script setup lang="ts">` and has no props, emits, or exports besides the default component.

## Relationships
- The dependency graph lists no neighbors for this file.
- In the file itself, it imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue` and passes `TEXT` to that component. That import is not a graph neighbor.
- The module comment says it is contributed to the `terms-sections` slot. The slot registration is not in this file.

## Notes
- The strings are placeholders, prefixed `[Legal text needed]` / `[Testo legale necessario]`. The operator must replace them with real legal wording.
- Locale coverage is English and Italian only.
