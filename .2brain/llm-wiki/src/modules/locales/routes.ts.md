---
source: src/modules/locales/routes.ts
source_sha256: b3ab9cc6e0dfb1cb69e8eda5ee552bf5177ba036e25ad3be982abf9350ad9001
context_sha256: 9a7dab59959dab3d13456adec93cebc49f37ba2576518554dfeca1363172dc6f
generated_at: 2026-12-14T11:25:17.610495+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/routes.ts

## Purpose
Route table for the locales module: a plain array of `RouteRecordRaw` entries, each lazy-loading its view. The module registry splices it into the app router.

## Key elements
- **Default export**: an array typed with `satisfies RouteRecordRaw[]`. It contains four routes:
  - `locales` (`LocalesList`): the languages board. Loads `src/modules/locales/views/LocalesList.vue`.
  - `locales/dictionary` (`LocalesDictionary`): the all-languages dictionary. Loads `src/modules/locales/views/LocalesDictionary.vue`.
  - `locales/:tag` (`LocaleEntries`): one language's entries. Loads `src/modules/locales/views/LocaleEntries.vue`.
  - `locales/translations/:entityType/:id` (`EntityTranslations`): the generic translation screen. Loads `src/modules/locales/views/EntityTranslations.vue`.
- All routes set `meta.access: 'auth'`, a `meta.can` permission pair, and a `meta.title` i18n key (`*-page.page-title`).
- The first three routes require `['update', 'Locale']`. `EntityTranslations` requires `['read', 'Translation']`.

## Relationships
- `src/modules/locales/module.ts` is the module entry. Per the file's header comment, the module registry splices this array into the app router.
- `src/modules/locales/tests/routes.spec.ts` is the spec for this route table.

## Notes
- The param is named `:tag`, not `:locale`. The parent route already owns `:locale` for the interface language, and a nested duplicate would silently shadow it in every guard.
- `locales/dictionary` is declared before `locales/:tag`. vue-router ranks static segments higher anyway, so the order is there for readers. No language may be registered with the tag "dictionary".
- `EntityTranslations` is gated on `read:Translation` instead of a product key. An unrestricted admin still reaches it. A translations-only role could get in without `update:Product`. No shipped role has exactly that shape, since `editor` carries both. The key is kept separable for a role that would.
- Paths are relative (no leading slash), so they resolve under a parent route.
