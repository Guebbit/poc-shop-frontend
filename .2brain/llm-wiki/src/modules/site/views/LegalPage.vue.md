---
source: src/modules/site/views/LegalPage.vue
generated_at: 2026-12-19T11:45:31.267535+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/views/LegalPage.vue

## Purpose
The Legal notice page of the site module. It shows who the operator is in full. The operator identity comes from the backend `GET /config` response, so a deployment sets it once through `NODE_LEGAL_*` and every page that shows it stays consistent. The page has only a one-line introduction of its own. If the backend has no operator configured, a red box says what is missing.

## Key elements
- **Named component block** (`export default { name: 'LegalPage' }`): gives the SFC a stable name for devtools and `<KeepAlive>`. It is needed because `<script setup>` cannot declare a name.
- **`<script setup>`**: calls `useI18n()` and destructures `t`, which translates the intro text.
- **Template**: a root `div#static-page-legal` wraps a `v-card` (`narrow-column max-w-2xl p-8`). The card contains, in order:
  - `LegalPlaceholder` with `page="legal"`, rendered only when `publicConfig` is loaded and has no `operator`.
  - A paragraph with the `static-pages.legal.intro` translation.
  - `OperatorIdentityBlock`.
  - `StaticPageLinks` with `current="legal"`.

## Relationships
- **`src/modules/site/components/OperatorIdentityBlock.vue`**: renders the operator identity details. It is used with no props.
- **`src/modules/site/tests/legal-page.spec.ts`**: the spec file for this page.

## Notes
- The placeholder condition is `publicConfig && !publicConfig.operator`. While `publicConfig` is still falsy, for example before config loads, the placeholder does not show.
- The page does not read operator fields itself. That is left to `OperatorIdentityBlock`.
- `LegalPlaceholder` and `StaticPageLinks` come from `@/ui/molecules/`, and `publicConfig` comes from `@/infrastructure/config.ts`.
