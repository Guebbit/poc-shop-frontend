---
source: src/modules/tasks/components/TasksPrivacyItem.vue
source_sha256: 5b263364b66285fe7374e6fdfc20c5dcdcabe844e2142cced67fff0dd9870e41
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:48:32.011888+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/components/TasksPrivacyItem.vue

## Purpose
A small Vue component that adds the `tasks` module's entry to the red box on the privacy page. That entry covers the copies kept of contact-form messages. It is contributed to the `privacy-sections` slot as one list item, so a build without `tasks` lists none of it. It only describes the text the operator must write. It does not contain the legal text itself.

## Key elements
- `TEXT` (`LegalChecklistText`): a constant with `en` and `it` placeholder strings. Both start with a "legal text needed" marker and ask the operator to describe the copies kept of contact-form messages.
- Template: renders a single `<LegalChecklistItem :text="TEXT" />`.

## Relationships
- The dependency graph lists no neighbors for this file.
- The header comment says it is contributed to the `privacy-sections` slot, but the registration is not in this file.

## Notes
- The strings are placeholders. The operator has to replace them with real legal text.
- The component has no props, state, or logic.
