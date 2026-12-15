---
source: src/modules/tasks/components/TasksPrivacyItem.vue
generated_at: 2026-12-14T12:58:13.843671+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/components/TasksPrivacyItem.vue

## Purpose
A small Vue component that supplies the `tasks` module's entry on the privacy page's red box: the copies kept of contact-form messages. It is contributed to the `privacy-sections` slot as a single list item, so a build without the `tasks` module shows none of it. It describes the text the operator must write. It does not contain that text.

## Key elements
- `TEXT` (`LegalChecklistText`): a constant with `en` and `it` placeholder strings. Both start with a "legal text needed" marker and say to describe the copies kept of contact-form messages.
- Template: renders `<LegalChecklistItem :text="TEXT" />` and nothing else.

## Relationships
- The dependency graph lists no neighbors for this file.
- It imports the `LegalChecklistItem` component and the `LegalChecklistText` type from `@/ui/molecules/LegalChecklistItem.vue`. It passes `TEXT` to that component, which does the rendering.
- The module comment says the component is contributed to the `privacy-sections` slot, but the slot registration is not in this file.

## Notes
- The strings are placeholders that prompt the operator to write the real legal text, not final copy.
- Only `en` and `it` locales are defined.
