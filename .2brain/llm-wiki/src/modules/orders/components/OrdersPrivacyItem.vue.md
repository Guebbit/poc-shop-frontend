---
source: src/modules/orders/components/OrdersPrivacyItem.vue
generated_at: 2026-12-14T11:50:54.989956+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/OrdersPrivacyItem.vue

## Purpose
A small Vue component that the `orders` module contributes to the `privacy-sections` slot. It adds one list item to the red box on the privacy page. That item covers the purchase hold, which is a pause on a buyer's checkout. The pause is either automatic, after repeated cancellations, or placed by staff. The slot contribution means a build without the `orders` module lists none of it.

## Key elements
- `TEXT` is a `LegalChecklistText` constant with `en` and `it` entries. Each entry is a placeholder, not final copy. It tells the operator to describe the purchase hold: when an order is held for review, and how the buyer asks a person to look at it. The `en` entry starts with `[Legal text needed]` and the `it` entry with `[Testo legale necessario]`.
- The template renders a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- The graph lists no neighbors for this file.
- The file imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue`, and passes `TEXT` to that component, which does the rendering. This import is not a graph neighbor.
- The module doc says it is contributed to the `privacy-sections` slot, but the registration is not in this file.

## Notes
- The file describes the text to write and does not contain the text itself. The operator must replace the `[Legal text needed]` placeholders with real legal wording in both languages.
- The component has no props, state or logic.
