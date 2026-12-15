---
source: src/ui/molecules/LegalChecklistItem.vue
source_sha256: 64fc29331878056de19337b5608fb93cc3d81e9a03398c9257e3cbdccc8896b1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:28:44.680646+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/LegalChecklistItem.vue

## Purpose
Renders one `<li>` line of the checklist in the red missing-text box. It shows a description of the legal text the operator must write, followed by Latin filler text. It carries no legal wording itself. Its text is a constant passed in as a prop, not a locale key, because legal text never goes through the runtime dictionary.

## Key elements
- **`LegalChecklistText`** (exported interface): holds the description in two languages, `en` (the fallback) and `it`.
- **Default export `{ name: 'LegalChecklistItem' }`**: a separate normal `<script>` block that gives the SFC a stable `name` for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- **`props.text`**: a required `LegalChecklistText`.
- **`LOREM`**: the constant `'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'`.
- **`description`** (computed): returns `text.it` when the `vue-i18n` `locale` is `'it'`, and `text.en` for any other locale.
- **Template**: `<li data-test="legal-checklist-item">` containing the description, then `<span lang="la">` with the filler. `lang="la"` marks the filler as Latin in every language.

## Relationships
The dependency graph lists no neighbors. The file imports only `computed` from `vue` and `useI18n` from `vue-i18n`. It uses `useI18n` only to read the current `locale`, not to look up messages. Its doc comment says it is a sibling of `LegalPlaceholder` in spirit (no legal wording, constant text). It does not import that component.

## Notes
- The language check is `locale === 'it'`, so only Italian and English are handled. Any other locale gets the English text.
- The filler stays in Latin regardless of the visitor's language.
- Use the `data-test="legal-checklist-item"` attribute to select the element in tests.
