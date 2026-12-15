---
source: src/modules/products/composables/use-translated-entity-form.ts
generated_at: 2026-12-14T12:19:52.735611+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/composables/use-translated-entity-form.ts

## Purpose
Shared composable for `src/modules/products/views/ProductCreate.vue` and `src/modules/products/views/ProductEdit.vue`. It wraps the toolkit form (`useStructureFormValidation`) and adds one language tab per entry of `form.translations`, per-tab error badges, and a common handler for failed submits. The views keep their own surrounding fields, the request itself, and whether a 412 can occur.

## Key elements
- **`TranslatedForm`**: the minimal form shape the composable needs: `translations: ProductTranslationsWrite`.
- **`TranslatedEntityFormOptions<TForm>`**: the options object:
  - `initial` and `schema` configure validation.
  - `formElement` is used for scroll-to-invalid.
  - `fallbackLocale` is a ref to the fallback locale tag.
  - `seedFallback` (optional) opens the fallback tab as soon as its tag is known.
  - `stored` (optional) is a getter for the translations the server already holds.
  - `onStale` (optional) handles a 412 and returns `true` if it did.
  - `reportSubmitError` shows failures that no field can take.
- **`useTranslatedEntityForm(options)`**: the main export. It returns everything from the toolkit validation handle, plus:
  - `openTags`: the open tabs, fallback first, derived from `form.translations` via `useTranslationTabOrder`.
  - `activeTab`: the shown tab. It is set once to the first tab and never moved by later changes.
  - `tabErrorCounts`: per-locale error counts for the badges.
  - `handleAddLocale(tag)`: opens a tab with the stored content if there is any, otherwise a blank `{title, description}`. It then activates the tab.
  - `handleRemoveLocale(tag)`: sets the entry to `null` if the server holds that locale (the PATCH delete signal). Otherwise it drops the key. If the removed tab was active, it moves to the first open tab.
  - `handleSubmitFailure(error)`: runs `onStale` first and stops if it returns `true`. Otherwise it merges per-language server errors into `tabErrorCounts`, then calls `applyServerErrors` with `title` and `description` mapped to `translations`. Unmapped errors go to `reportSubmitError`.

## Relationships
- **`src/modules/products/translation-tab-errors.ts`**: supplies `translationTabErrorCountsFromZodError` (client-side schema errors) and `translationTabErrorCountsFromServerError` (server errors), plus the `TranslationTabErrorCounts` type.
- **`src/modules/products/views/ProductCreate.vue` / `src/modules/products/views/ProductEdit.vue`**: the consumers. Create uses `seedFallback`. Edit gets the fallback from the record and supplies `stored`.
- **`src/modules/products/tests/use-translated-entity-form.spec.ts` and `src/modules/products/tests/use-translated-entity-form-baseline.spec.ts`**: test suites for this composable.
- **`src/modules/products/index.ts`**: a graph neighbor of this file. The file content doesn't show how the two relate.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but this file doesn't import or use it.
- External dependencies: `@guebbit/vue-toolkit` (`useStructureFormValidation`, `useNotificationsStore`), `vue-i18n`, `zod` (type only), the `useTranslationTabOrder` composable (imported from `@/ui/composables/use-translation-tab-order.ts`), and the `ProductTranslationsWrite` type from `@types`.

## Notes
- The `translations` shape follows the write body: the default language's tab becomes the top-level `title`/`description` on submit. For other tabs, an object upserts a locale, `null` deletes it, and an absent key leaves it alone.
- `useI18n`'s `locale` is the app's interface language, not the open tab. It is passed as `revalidateOn`, so changing it revalidates.
- With `seedFallback`, the blank fallback slot is added only if it is missing. If the form was still clean, the baseline is reset with `setInitialData` so a pristine create doesn't read as dirty.
- `tabErrorCounts` is recomputed with `schema.safeParse` whenever `showFormErrors` or the form changes (deep watch). It is cleared while errors are hidden. The toolkit's own `formErrors` can't be used because it merges all `translations.*` issues into one bucket.
- The fallback locale is read as `fallbackLocale.value ?? ''` when classifying server errors. A comment says it is unknown only before the locales load, when no form is open to submit.
- `handleRemoveLocale` is never called for the fallback tab, because `TranslationTabs` doesn't offer it.
