---
source: src/modules/shop/components/ShopTermsItem.vue
generated_at: 2026-12-19T11:43:25.276352+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/components/ShopTermsItem.vue

## Purpose
A small Vue single-file component that adds the shop module's backorder promise to the "red box" on the terms page. It is contributed to the `terms-sections` slot as list items, so a build without the `shop` module lists none of it. It holds a description of the legal text the operator must write, not the final text.

## Key elements
- `TEXT` (a `LegalChecklistText` constant): per-language placeholder strings.
  - `en`: `[Legal text needed] Describe the backorder promise.`
  - `it`: `[Testo legale necessario] Descrivere la promessa per gli ordini in arretrato.`
- Template: renders a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- No graph neighbors are listed for this file.
- In the file's own code, it uses the `LegalChecklistItem` component and the `LegalChecklistText` type, both imported from `@/ui/molecules/LegalChecklistItem.vue`. It passes `TEXT` to the component through the `text` prop.
- The file says it is contributed to the `terms-sections` slot, but the registration code is not in this file.

## Notes
- The strings are placeholders, marked `[Legal text needed]` / `[Testo legale necessario]`. The operator is expected to replace them with the real backorder promise.
- The component has no props, state or logic. It uses `<script setup lang="ts">`.
