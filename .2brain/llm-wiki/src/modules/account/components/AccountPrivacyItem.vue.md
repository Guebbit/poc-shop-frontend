---
source: src/modules/account/components/AccountPrivacyItem.vue
generated_at: 2026-12-19T11:07:28.295500+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AccountPrivacyItem.vue

## Purpose
A small Vue component that the `account` module contributes to the `privacy-sections` slot. It renders one list item in the red box on the privacy page. That item covers account deletion, which waits out a grace period before it is final. Because it is contributed through the slot, a build without the `account` module shows none of it. The file holds only a description of the legal text the operator must write. It doesn't hold the final text.

## Key elements
- `TEXT` (const, `LegalChecklistText`): a bilingual (`en`, `it`) placeholder. Both versions start with a "[Legal text needed]" marker. They ask the operator to describe what happens on account deletion: the grace period and what is kept.
- Template: a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- It has no graph neighbors, so no tracked dependency edges link it to other files.
- The script imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue`. The molecule does the rendering, and this file only supplies the text description.
- The module doc says it is contributed to the `privacy-sections` slot. The slot registration is not in this file.

## Notes
- The strings are placeholders on purpose. The operator is expected to supply the real legal wording.
- There is no logic or state. The component is `<script setup lang="ts">` with a constant and one child component.
