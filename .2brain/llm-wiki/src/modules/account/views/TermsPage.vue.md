---
source: src/modules/account/views/TermsPage.vue
<<<<<<< HEAD
source_sha256: eb74db3d4b9d23de2e664b3657f09fdc026da44c02a0de648a247ffb9cc2ff4a
context_sha256: 6d3659dfb502ff85c853bf7dda6f84dd89b13164c0dc2dbd654a3eb41af5b860
generated_at: 2026-12-14T10:37:12.703284+00:00
=======
generated_at: 2026-12-19T06:18:03.193892+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/TermsPage.vue

## Purpose
<<<<<<< HEAD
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
=======
Dedicated terms-of-service page for the account module. It is its own component rather than a shared paragraph renderer, since legal copy needs its own structure (headings, lists, numbered clauses). The repository ships no legal wording. The page opens with a red "LEGAL TEXT MISSING" placeholder box that the operator replaces before going live.

## Key elements
- **Named script block** (`export default { name: 'TermsPage' }`): gives the SFC a stable `name` for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- **`t`** (from `useI18n`): used for the version line, key `static-pages.terms.version`.
- **`contributions`** (`useSlot('terms-sections')`): list items that modules add to the placeholder box. They describe what each module that sells still needs written. The slot is empty on a build without such modules.
- **`operatorIdentity`** (`useSlot('operator-identity')`): blocks that modules contribute to say who runs the site.
- **Template**: wraps everything in `#static-page-terms` and a `v-card` (`narrow-column max-w-2xl p-8`), in this order:
  1. `<LegalPlaceholder page="terms">`. When `contributions` is non-empty, it holds a `<ul data-test="terms-checklist">` that renders each contribution as a dynamic component.
  2. Each `operatorIdentity` block, rendered as a dynamic component.
  3. A version paragraph (`data-test="terms-version"`), shown only when `publicConfig` is truthy. It displays `publicConfig.termsVersion`.
  4. `<StaticPageLinks current="terms" />`.

## Relationships
- `src/modules/account/tests/terms-page.spec.ts`: the spec for this page. The `data-test` hooks (`terms-checklist`, `terms-version`) are the likely test anchors.

## Notes
- The page contains no actual legal text. Operators must replace the placeholder before launch.
- The checklist `<ul>` and the operator identity blocks both render nothing when their slots are empty.
- The two script blocks (plain and `setup`) are both required.
- It imports `publicConfig` (`@/infrastructure/config.ts`), `useSlot` (`@/kernel/slots.ts`), `LegalPlaceholder` and `StaticPageLinks` (`@/ui/molecules/`).
>>>>>>> core
