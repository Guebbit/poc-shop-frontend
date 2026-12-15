---
source: src/modules/payments/components/PaymentsTermsItem.vue
source_sha256: 848aad3347125088df655b1e8a09cbb2d3c0358326be2455c51f796c4555ffac
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:08:53.932912+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaymentsTermsItem.vue

## Purpose
A small Vue component that supplies the payments module's entry in the red box on the terms page. It covers the prices and the payment. It is contributed to the `terms-sections` slot as a list item, so a build without the `payments` module lists none of it. The component holds a description of the legal text the operator must write. It does not hold the legal text itself.

## Key elements
- `TEXT`: a `LegalChecklistText` constant with `en` and `it` placeholder strings. Both start with a "legal text needed" marker and ask the operator to describe the prices and payment.
- Template: a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- The dependency graph lists no neighbors for this file.
- The module comment says it is contributed to the `terms-sections` slot. The registration is not in this file.

## Notes
- The strings are placeholders for the operator to replace. They are not final legal copy.
- Localized text exists only for `en` and `it`.
