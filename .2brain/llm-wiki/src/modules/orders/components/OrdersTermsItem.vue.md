---
source: src/modules/orders/components/OrdersTermsItem.vue
source_sha256: ef1e9a3ec874526c4f7d31d216b19f129b8574df609c05765e12ffa131c20c48
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:51:02.856141+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/OrdersTermsItem.vue

## Purpose
A small Vue single-file component that contributes the orders module's entry to the red box on the terms page. The entry covers the pause on new orders after repeated cancellations. It is meant to be contributed to the `terms-sections` slot as list items, so a build without the `orders` module shows none of it. The file holds only a description of the legal text the operator must write, not the final text.

## Key elements
- `TEXT` (const, typed `LegalChecklistText`): bilingual (`en`, `it`) placeholder strings, each starting with a "[Legal text needed]" marker. They tell the operator what to describe:
  - what triggers the pause;
  - how long it lasts;
  - that it never blocks a withdrawal or existing orders;
  - how to contest it.
- Template: renders a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- The dependency graph lists no neighbors for this file.
- The module comment says it is contributed to the `terms-sections` slot, but the slot host and registration are not in this file.

## Notes
- The strings are placeholders. The operator must replace them with real legal text.
- Adding another language or changing the wording means editing `TEXT`. The component has no props, logic, or state.
