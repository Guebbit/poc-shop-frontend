---
source: src/modules/account/components/AccountPrivacyItem.vue
<<<<<<< HEAD
generated_at: 2026-12-14T10:07:39.363171+00:00
=======
generated_at: 2026-12-19T06:10:59.284385+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AccountPrivacyItem.vue

## Purpose
<<<<<<< HEAD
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
=======
A small Vue single-file component that adds the account-deletion entry to the red box on the privacy page. Deletion waits out a grace period before it becomes final. The component is contributed to the `privacy-sections` slot as one list item, so a build without the `account` module shows none of it. It holds only a description of the text the operator must write, not the final legal text.

## Key elements
- `TEXT` (`LegalChecklistText`): a constant with `en` and `it` placeholder strings. Both start with a "[Legal text needed]" marker and ask the operator to describe what happens on account deletion: the grace period and what is kept.
- Template: renders a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- The file has no graph neighbors.
- It imports `LegalChecklistItem` and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue` and passes `TEXT` to it.
- The module doc says it is contributed to the `privacy-sections` slot. The registration is not in this file.

## Notes
- The strings are placeholders. The operator has to replace them with the real legal wording.
- Both `en` and `it` locales are provided.
>>>>>>> core
- The component has no props, state, or logic.
