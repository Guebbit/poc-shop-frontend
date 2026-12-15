---
source: src/modules/account/views/TermsPage.vue
source_sha256: eb74db3d4b9d23de2e664b3657f09fdc026da44c02a0de648a247ffb9cc2ff4a
context_sha256: 6d3659dfb502ff85c853bf7dda6f84dd89b13164c0dc2dbd654a3eb41af5b860
generated_at: 2026-12-14T10:37:12.703284+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/TermsPage.vue

## Purpose
Vue single-file component for the terms-of-service page. It is a dedicated component, not a shared paragraph renderer, because legal copy needs its own structure. The page opens with a red "LEGAL TEXT MISSING" placeholder box that the operator replaces before going live (the repository ships no legal wording). The page also shows operator identity and the Terms version when these are available.

## Key elements
- **Named script block**: a plain `<script>` exporting `{ name: 'TermsPage' }`. It gives the component a stable name for devtools and `<KeepAlive>`, since `<script setup>` cannot declare one.
- **`t`**: from `useI18n()`. It is used for the version line (`static-pages.terms.version`).
- **`contributions`**: `useSlot('terms-sections')`. It holds what each selling module adds to the placeholder's checklist, as one or more list items each. It is empty on a build without such modules.
- **`operatorIdentity`**: `useSlot('operator-identity')`. It holds blocks that modules contribute to say who runs the site.
- **Template**:
  - Renders inside `#static-page-terms` in a `v-card`.
  - `<LegalPlaceholder page="terms">` wraps a `<ul data-test="terms-checklist">`. The list renders only when `contributions.length > 0`, and each contribution is rendered as a dynamic component.
  - Each `operatorIdentity` block is rendered as a dynamic component.
  - `<p data-test="terms-version">` shows `publicConfig.termsVersion`, only when `publicConfig` is set.
  - `<StaticPageLinks current="terms" />` renders at the bottom.

## Relationships
- `src/modules/account/tests/terms-page.spec.ts`: the spec for this page. The `data-test` hooks (`terms-checklist`, `terms-version`) are presumably what it targets.

## Notes
- Slot contributions are keyed by array index and rendered as components, so modules supply components, not plain data.
- The page contains no legal text itself. Operators are expected to replace the placeholder.
