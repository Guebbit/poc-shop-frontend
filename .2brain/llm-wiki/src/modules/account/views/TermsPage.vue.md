---
source: src/modules/account/views/TermsPage.vue
source_sha256: eb74db3d4b9d23de2e664b3657f09fdc026da44c02a0de648a247ffb9cc2ff4a
context_sha256: 6d3659dfb502ff85c853bf7dda6f84dd89b13164c0dc2dbd654a3eb41af5b860
generated_at: 2026-12-19T11:17:50.480322+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/TermsPage.vue

## Purpose
Dedicated terms-of-service page for the account module. It is its own component, not a shared paragraph renderer, because legal copy needs its own structure (headings, lists, numbered clauses). The repository ships no legal wording. The page opens with a red "LEGAL TEXT MISSING" placeholder that the operator replaces before going live.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'TermsPage'`. This gives the SFC a stable name for devtools and `<KeepAlive>`, since `<script setup>` can't declare one.
- **`t`** (from `useI18n`): translates the version line (`static-pages.terms.version`).
- **`contributions`** (`useSlot('terms-sections')`): list-item components that modules add to the placeholder's checklist. They describe what each selling module still needs written. The list is empty on a build without such modules.
- **`operatorIdentity`** (`useSlot('operator-identity')`): blocks that modules contribute to say who runs the site.
- **Template** (`#static-page-terms`, inside a `v-card`):
  - `LegalPlaceholder page="terms"` wraps a `<ul data-test="terms-checklist">`. The list renders only when `contributions` is non-empty, with one dynamic `<component>` per contribution.
  - Each operator-identity block is rendered in turn.
  - `<p data-test="terms-version">` shows `publicConfig.termsVersion`, only when `publicConfig` is set.
  - `StaticPageLinks current="terms"` renders the links to the other static pages.

## Relationships
- `src/modules/account/tests/terms-page.spec.ts` is the test for this page. The `data-test` hooks `terms-checklist` and `terms-version` are the natural selectors for it.

## Notes
- Other modules extend the page only through the `terms-sections` and `operator-identity` slots. The page does not import those modules.
- The checklist `<ul>` is absent, not empty, when no module contributes.
- The version line is hidden when `publicConfig` is falsy.
