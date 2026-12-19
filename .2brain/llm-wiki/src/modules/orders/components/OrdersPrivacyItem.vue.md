---
source: src/modules/orders/components/OrdersPrivacyItem.vue
source_sha256: df73681bff081e59d0df05fd2df9560e8359f3971cbcce3228c983d7a44987fe
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:32:33.936954+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/components/OrdersPrivacyItem.vue

## Purpose
Supplies the `orders` module's entry for the red box on the privacy page. It covers the purchase hold, which is a pause on a buyer's checkout. The pause is either automatic after repeated cancellations or placed by staff. The component is contributed to the `privacy-sections` slot as a single list item, so a build without the `orders` module shows none of it. It holds a description of the legal text to write, not the legal text itself.

## Key elements
- `TEXT` (`LegalChecklistText`): a per-locale placeholder with `en` and `it` entries. Each begins with "[Legal text needed]" / "[Testo legale necessario]" and tells the operator to describe the purchase hold: when an order is held for review, and how the buyer asks a person to look at it.
- Template: renders `<LegalChecklistItem :text="TEXT" />` and nothing else.

## Relationships
- No graph neighbors are listed for this file.
- The module doc says it is contributed to the `privacy-sections` slot. The registration is not in this file.

## Notes
- The strings are instructions for the operator and are meant to be replaced with real legal copy.
- Any added locale has to be supplied in `TEXT` in the same shape as `en` and `it`.
