---
source: src/modules/products/composables/use-translated-entity-form.ts
source_sha256: 92343a101c28eca942101665fd0dc59c14affad8905f9dbbbd23063662ff57c7
context_sha256: 557552215732fd3311fbcd74939ad316eb8d57cb9dfb789df4a4c380f035008e
generated_at: 2026-12-19T11:39:07.121048+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/composables/use-translated-entity-form.ts

## Purpose
Shared composable for `ProductCreate.vue` and `ProductEdit.vue`. It wraps the toolkit's `useStructureFormValidation` and adds one language tab per entry of `form.translations`, per-tab error badges, and a common failure handler for rejected submits. The views keep their own surrounding fields, the request itself, and whether a 412 can occur.

## Key elements
- **`TranslatedForm`**: the minimal form shape. It has only `translations: ProductTranslationsWrite`.
- **`TranslatedEntityFormOptions<TForm>`**: the options object.
  - `initial`, `schema`, `formElement`, `fallbackLocale`: required inputs.
  - `seedFallback?`: opens the fallback tab as soon as its tag is known (used by create).
  - `stored?`: returns the translations the server already holds.
  - `onStale?`: returns `true` if it handled a 412.
  - `reportSubmitError`: called for failures no field can take.
- **`useTranslatedEntityForm(options)`**: the composable. It returns everything from the toolkit validation handle (`...validation`) plus:
  - `openTags`: open tab tags, fallback first. Derived from `form.translations` via `useTranslationTabOrder`.
  - `activeTab`: the tab being shown. It is set once to the first tag and never moved by later changes.
  - `tabErrorCounts`: per-locale error counts for the badges.
  - `handleAddLocale(tag)`: opens a tab with the stored content if it exists, otherwise a blank `{ title, description }`. It then activates that tab.
  - `handleRemoveLocale(tag)`: sets the entry to `null` if the server holds that locale (the delete signal). Otherwise it drops the key. If the removed tab was active, it moves to the first open tab.
  - `handleSubmitFailure(error)`: runs `onStale` first. It then merges per-language server error counts into `tabErrorCounts` and calls `applyServerErrors`. That call maps `title` and `description` to `translations`, and `onUnmapped` calls `reportSubmitError`.

## Relationships
- **`src/modules/products/translation-tab-errors.ts`**: supplies `translationTabErrorCountsFromZodError` (client-side validation) and `translationTabErrorCountsFromServerError` (422 responses), plus the `TranslationTabErrorCounts` type.
- **`src/modules/products/views/ProductCreate.vue` / `ProductEdit.vue`**: the consumers. Create passes `seedFallback`. Edit gets its fallback tab from the record and uses `stored`/`onStale`.
- **`use-translated-entity-form.spec.ts` / `use-translated-entity-form-baseline.spec.ts`**: tests for this composable.
- **`src/modules/products/index.ts`**: a graph neighbor of this file. The file content doesn't show how they interact.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor. This file doesn't import or call it.

## Notes
- `useI18n`'s `locale` is the app's interface language, not the open tab. Changing it triggers revalidation (`revalidateOn: locale`).
- `openTags` is derived from the form data, so `resetForm()` cannot desync the tab bar.
- With `seedFallback`, the blank fallback slot is added to the dirty baseline via `setInitialData` only if the form was still clean. A pristine create therefore doesn't read as dirty.
- `tabErrorCounts` is computed by re-running `schema.safeParse` because the toolkit's `formErrors` merges all `translations.*` issues into one bucket. Counts are empty until `showFormErrors` is true.
- The fallback tab is never offered for removal (see `TranslationTabs`), so `handleRemoveLocale` doesn't handle it.
- On submit, the default language's tab becomes the body's top-level `title`/`description`. For other tabs, an object upserts, `null` deletes, and an absent key leaves the locale alone (see `translations-body.ts`).
