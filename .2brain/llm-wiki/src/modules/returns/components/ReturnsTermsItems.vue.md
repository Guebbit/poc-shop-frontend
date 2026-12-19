---
source: src/modules/returns/components/ReturnsTermsItems.vue
generated_at: 2026-12-19T11:41:49.524767+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/ReturnsTermsItems.vue

## Purpose
Contributes the returns-related list items to the terms page's red box: the right of withdrawal and the 2-year legal guarantee. It is supplied to the `terms-sections` slot, so a build without the `returns` module shows none of it. Each item holds only a description of the legal text the operator must write, not the text itself.

## Key elements
- `TEXT_1`: a `LegalChecklistText` (`en` and `it`) with a "[Legal text needed]" placeholder asking for a description of the right of withdrawal, including its model form.
- `TEXT_2`: a `LegalChecklistText` (`en` and `it`) with a placeholder asking for a description of the 2-year legal guarantee.
- Template: renders two `LegalChecklistItem` components in sequence. The first has `id="terms-withdrawal"` and uses `TEXT_1`. The second has no `id` and uses `TEXT_2`.

## Relationships
- It has no graph neighbors.
- It imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue`, and renders each item through it.
- The module doc comment says it is contributed to the `terms-sections` slot. The registration is not in this file.

## Notes
- The template has two root nodes (a fragment). The items are meant to be inserted as siblings into a list.
- Only the withdrawal item has an `id` (`terms-withdrawal`). It is presumably an anchor or link target, but this file doesn't confirm that.
- Both texts are bilingual (English and Italian). Any new text must supply both `en` and `it` keys.
