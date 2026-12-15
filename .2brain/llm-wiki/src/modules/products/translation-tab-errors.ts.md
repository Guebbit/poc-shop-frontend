---
source: src/modules/products/translation-tab-errors.ts
source_sha256: c3f5eedb1e432740e0f63ca7a0ed79a2f342532b5d0b1a5e6ef767134d9e1a96
context_sha256: 5548b81008dd35af85be9495dae22118bb3e9a19c1e13b722312923de1574731
generated_at: 2026-12-14T12:31:50.293116+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/translation-tab-errors.ts

## Purpose
Converts validation failures into a per-locale error count, so the product create/edit pages (`ProductCreate.vue`/`ProductEdit.vue`) can badge the language tab that owns a failure. `useStructureFormValidation.formErrors` can't do this. It keys errors by `issue.path[0]`, so every locale's title/description issue falls into one flat `translations` bucket. This module keeps the locale.

## Key elements
- `TranslationTabErrorCounts` (type): `Record<string, number>`, for example `{ it: 2, es: 1 }`. Locales with no issues are absent, so `Object.keys(...).length` tells you whether there are any errors.
- `translationTabErrorCounts(issues)`: Buckets issues shaped `{ path, message }` by locale. Issues whose path isn't `['translations', <locale>, ...]` are skipped.
- `translationTabErrorCountsFromZodError(error)`: Runs `translationTabErrorCounts` on `error.issues` from a `ZodError`.
- `translationTabErrorCountsFromServerError(error, fallbackLocale)`: Reads an unknown rejected write (a `PATCH` error) and counts errors per locale.
  - It looks for an `errors` array on `error`, `error.data`, or `error.response.data`, and uses the first one that has it.
  - Each item's `details.field` is read. A top-level `title` or `description` is counted against `fallbackLocale`, which is the default language. A `translations.<locale>.<field>` pointer is split on `.` and counted for its locale. Other fields are ignored.
- Internal helpers: `TranslationIssue` (minimal issue shape), `DEFAULT_LANGUAGE_FIELDS` (`title`, `description`), `isRecord`, and `localeOf`.

## Relationships
- Neighbors `src/modules/products/composables/use-translated-entity-form.ts` and `src/modules/products/index.ts` are related to this file in the dependency graph. The file's content doesn't show how they use it.
- `src/modules/products/tests/translation-tab-errors.spec.ts` is the test file for these functions.
- The doc comments reference `useStructureFormValidation` (`formErrors`, `applyServerErrors`) and vue-toolkit's `findErrorCollection`. Only `zod`'s `ZodError` type is imported.

## Notes
- The server path mirrors `applyServerErrors`' envelope lookup but keeps the locale that its flat bucket drops.
- The server-error reader narrows `unknown` by hand instead of importing an envelope type.
- Locale extraction requires `path[1]` to be a string. Whole-body refinements and top-level failures such as `price` are not counted.
- `TranslationIssue` is deliberately minimal, so a schema swap only breaks this file if the shape it reads changes.
