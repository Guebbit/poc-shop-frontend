---
source: src/modules/account/components/AccountPrivacyItem.vue
generated_at: 2026-12-14T10:07:39.363171+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AccountPrivacyItem.vue

## Purpose
A small Vue single-file component that supplies the account-deletion entry for the red box on the privacy page. It describes account deletion, which waits out a grace period before becoming final. It is contributed to the `privacy-sections` slot as one list item, so a build without the `account` module shows none of it. It holds a description of the text to write, not the final legal text.

## Key elements
- `TEXT` (`LegalChecklistText`): bilingual (`en`, `it`) placeholder strings. Both start with a "[Legal text needed]" marker and ask the operator to describe what happens on account deletion: the grace period and what is kept.
- Template: renders a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- No graph neighbors are listed for this file.
- The module comment says it is contributed to the `privacy-sections` slot. The slot and its host are not part of this file.
- It uses `LegalChecklistItem` and the `LegalChecklistText` type, imported from `@/ui/molecules/LegalChecklistItem.vue`, to render `TEXT`. This is an import in the file, not a listed graph neighbor.

## Notes
- The strings are placeholders. The operator must replace them with real legal copy for each language.
- The component has no props, state, or logic.
