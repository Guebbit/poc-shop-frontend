---
source: src/modules/delivery/components/DeliveryTermsItem.vue
generated_at: 2026-12-19T11:23:47.026929+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/DeliveryTermsItem.vue

## Purpose
A small Vue component that contributes the "delivery" entry to the red box on the terms page. It is meant to be supplied to the `terms-sections` slot as a list item, so a build without the `delivery` module doesn't list it. It holds a placeholder describing the legal text the operator must write. It does not hold the legal text itself.

## Key elements
- `TEXT` (`LegalChecklistText`): a constant with `en` and `it` placeholder strings: "[Legal text needed] Describe the delivery." and its Italian equivalent.
- Template: a single `<LegalChecklistItem id="terms-delivery" :text="TEXT" />`.

## Relationships
- No graph neighbors are listed for this file, so no relationships to other tracked files are documented here.
- In the file itself, it imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue` and renders that component. The `terms-sections` slot is mentioned only in the module comment.

## Notes
- The strings are placeholders. The operator must replace them with the real delivery terms.
- The element id `terms-delivery` is fixed in the template.
- Texts are provided per locale (`en`, `it`).
