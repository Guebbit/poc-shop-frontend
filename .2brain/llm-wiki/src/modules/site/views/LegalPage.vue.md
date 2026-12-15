---
source: src/modules/site/views/LegalPage.vue
source_sha256: 43a55398799f5b8d5b104bb6317ccde71b9b977727f0c8583930af4f5dc8be7c
context_sha256: 54f83208d8d12eb115e4ceb541ee094d9f94e15c1761b0629e3404127277f7a1
generated_at: 2026-12-14T12:48:41.651513+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/views/LegalPage.vue

## Purpose
The Legal notice page. It shows who the operator is in full, using identity data that comes from `GET /config`. A deployment sets that data once in `NODE_LEGAL_*`, and every page that shows it stays in step. The page has only a one-line introduction of its own.

## Key elements
- **Named component block** (`<script lang="ts">`): exports a default object with `name: 'LegalPage'`. This gives the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`<script setup>`**: calls `useI18n()` and takes `t` for the introduction text.
- **Template**: a root `<div id="static-page-legal">` wrapping a `v-card` (`narrow-column max-w-2xl p-8`). Inside the card, in order:
  - `LegalPlaceholder` with `page="legal"`, rendered only when `publicConfig` exists and `publicConfig.operator` is falsy.
  - A paragraph showing `t('static-pages.legal.intro')`.
  - `OperatorIdentityBlock`.
  - `StaticPageLinks` with `current="legal"`.

## Relationships
- `src/modules/site/components/OperatorIdentityBlock.vue`: rendered with no props. It presents the operator identity, and this page delegates all identity rendering to it.
- `src/modules/site/tests/legal-page.spec.ts`: the spec for this page.

## Notes
- The placeholder check needs `publicConfig` (imported from the infrastructure config module) to be truthy. While the config is still unloaded, no placeholder appears. It shows only once the config has loaded and has no operator.
- `LegalPlaceholder` and `StaticPageLinks` are shared UI molecules, imported from `@/ui/molecules/`. The placeholder is the red box that says what is missing.
