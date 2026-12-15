---
source: src/ui/molecules/LegalPlaceholder.vue
source_sha256: a5d8b992a33c50d77dc3d3b7511352dc6da97d19f6aeaac71f4a91e11d653c3f
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:28:51.403503+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/LegalPlaceholder.vue

## Purpose
A placeholder shown on the Terms, Privacy and Legal notice pages until the operator supplies the real legal text. It renders a red error box saying the legal text is missing and describing what that text must cover, followed by lorem ipsum. It contains no legal wording on purpose, so a base template can't ship words that someone might mistake for their own. The operator is expected to replace this component in the view before going live.

## Key elements
- **Component name block**: a separate `<script>` block sets `name: 'LegalPlaceholder'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`page` prop**: `'terms' | 'privacy' | 'legal'`. It selects which notice and which filler to show.
- **`TITLE`**: the constant `'LEGAL TEXT MISSING'`. It is English in every language and is wrapped in `lang="en"`.
- **`NOTICE`**: descriptions of the text to be provided, keyed by language (`en`, `it`) and then by page. Each one describes what the text must say and ends with "Provided by the user" (or "Da fornire dall'utente" in Italian). The `legal` notice points to the backend's `NODE_LEGAL_*` settings.
- **`LOREM`**: Latin filler paragraphs per page. There are 6 for terms, 9 for privacy and 1 for legal. The filler is wrapped in `lang="la"`.
- **`notice`** (computed): reads `locale` from `useI18n()`. It returns the Italian notice when the locale is `'it'`, and the English one for any other locale.
- **Template**: a root `div[data-test="legal-placeholder"]` containing:
  - a `v-alert` (`type="error"`, `variant="flat"`, `data-test="legal-missing"`) with the title, the notice and a default `<slot />`;
  - a `div[data-test="legal-lorem"]` with one `<p>` per lorem paragraph.

## Relationships
It has no graph neighbors. It depends only on `vue` (`computed`), `vue-i18n` (`useI18n`) and the `v-alert` component, which is used in the template without an import in this file.

## Notes
- The texts are constants, not i18n keys. The admin dictionary can change a key at runtime, and legal text ships with the template and its `NODE_TERMS_VERSION`.
- Only English and Italian notices exist. Any other locale falls back to English.
- The default slot renders inside the alert, after the notice. Pages use it to list what each part of the app still needs written.
- The `data-test` attributes (`legal-placeholder`, `legal-missing`, `legal-lorem`) are hooks for tests.
