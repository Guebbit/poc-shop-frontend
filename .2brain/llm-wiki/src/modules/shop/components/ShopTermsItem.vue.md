---
source: src/modules/shop/components/ShopTermsItem.vue
generated_at: 2026-12-14T12:43:29.830780+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/components/ShopTermsItem.vue

## Purpose
A small Vue single-file component that supplies the shop module's contribution to the terms page's red box: the backorder promise. It is contributed to the `terms-sections` slot as a list item, so a build without the `shop` module lists none of it. The file holds a description of the legal text the operator must write, not the final text.

## Key elements
- `TEXT` (`LegalChecklistText`): a constant with `en` and `it` placeholders. They read "[Legal text needed] Describe the backorder promise." and its Italian equivalent.
- Template: renders a single `LegalChecklistItem` and passes `TEXT` through its `text` prop.
- Imports `LegalChecklistItem` (default) and the `LegalChecklistText` type from `src/ui/molecules/LegalChecklistItem.vue`, which it references through the `@/ui/molecules/LegalChecklistItem.vue` import alias.

## Relationships
- The dependency graph lists no neighbors for this file.
- Its only import is `LegalChecklistItem`, used for rendering and for the text type.
- The module doc says it is contributed to the `terms-sections` slot, but the file doesn't show how it is registered.

## Notes
- The strings are placeholders that tell the operator what to write. They are not real legal copy.
- Text is keyed by locale (`en`, `it`), so any new locale would need its own entry.
- The component has no props, state, or logic.
