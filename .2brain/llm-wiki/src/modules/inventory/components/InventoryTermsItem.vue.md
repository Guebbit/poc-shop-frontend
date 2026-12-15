---
source: src/modules/inventory/components/InventoryTermsItem.vue
generated_at: 2026-12-14T11:14:12.019564+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/InventoryTermsItem.vue

## Purpose
A small Vue component that supplies the inventory module's contribution to the red box on the terms page: the preorder limit. It is contributed to the `terms-sections` slot as list items, so a build without the `inventory` module lists none of it. It holds only a description of the legal text the operator must write, not the final text.

## Key elements
- `TEXT` (const, typed `LegalChecklistText`): bilingual (`en`, `it`) placeholder strings. Both start with a "[Legal text needed]" marker and say to describe the preorder limit.
- Template: renders a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- No graph neighbors are listed for this file.
- It imports the default export `LegalChecklistItem` and the type `LegalChecklistText` from `@/ui/molecules/LegalChecklistItem.vue` and delegates all rendering to that component.

## Notes
- The strings are placeholders, not real legal text. The operator must replace them with the actual preorder-limit wording.
- Placeholders are supplied only for `en` and `it`.
