---
source: src/modules/delivery/components/DeliveryTermsItem.vue
generated_at: 2026-12-14T11:07:28.480670+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/DeliveryTermsItem.vue

## Purpose
A small Vue component that supplies the "delivery" entry in the red box on the terms page. It is contributed to the `terms-sections` slot as a list item, so a build without the `delivery` module lists nothing for it. It holds only a description of the legal text the operator must write, not the text itself.

## Key elements
- `TEXT` (`LegalChecklistText`): a placeholder per locale, `en` ("[Legal text needed] Describe the delivery.") and `it` ("[Testo legale necessario] Descrivere la consegna.").
- Template: renders a single `LegalChecklistItem` with `id="terms-delivery"` and `:text="TEXT"`.

## Relationships
- The graph lists no neighbors for this file.
- The file imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue`. It passes the item its `id` and `text` and leaves all rendering to it.
- Its doc comment says it is contributed to the `terms-sections` slot, but the registration is not in this file.

## Notes
- The strings are placeholders that tell the operator what to write. They are not the final legal copy.
- The element id `terms-delivery` is fixed in the template.
