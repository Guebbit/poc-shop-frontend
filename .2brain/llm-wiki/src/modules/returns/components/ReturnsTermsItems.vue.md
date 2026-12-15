---
source: src/modules/returns/components/ReturnsTermsItems.vue
generated_at: 2026-12-14T12:34:53.922722+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/components/ReturnsTermsItems.vue

## Purpose
Supplies the returns-related entries for the terms page's red box (the legal checklist): the right of withdrawal and the 2-year legal guarantee. It is contributed to the `terms-sections` slot as list items, so a build without the `returns` module lists none of it. Each entry is a description of the text the operator must write, not the legal text itself.

## Key elements
- `TEXT_1`: a `LegalChecklistText` with `en` and `it` placeholders. It tells the operator to describe the right of withdrawal, with its model form. Both strings start with a "[Legal text needed]" marker (Italian: "[Testo legale necessario]").
- `TEXT_2`: a `LegalChecklistText` with `en` and `it` placeholders. It tells the operator to describe the 2-year legal guarantee.
- Template: renders two `LegalChecklistItem` components as sibling root nodes.
  - The first has `id="terms-withdrawal"` and `TEXT_1`.
  - The second has `TEXT_2` and no `id`.

## Relationships
- The graph lists no neighbors for this file, so no dependency-graph interactions are recorded.
- From the file content alone: it imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue`, and its module doc says the `terms-sections` slot consumes it. The slot host is not part of this file.

## Notes
- The template has multiple root nodes (a fragment), so the slot host receives two list items.
- Only the withdrawal item has an `id` (`terms-withdrawal`). It is presumably there so other content can link or anchor to it, but the file does not show this.
- Text is bilingual (`en`/`it`). Adding a language means extending both constants.
