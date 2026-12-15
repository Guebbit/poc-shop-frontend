---
source: src/modules/products/views/ProductEdit.vue
source_sha256: 73c6c1235c039947f15cca250e9bd212316c0e637ff1d7b1a4e2ae10132d8875
context_sha256: 626a9ead557fb378fee80f7aae17e53d69d97d1c9daf462d981e43c6c1f39118
generated_at: 2026-12-14T12:32:50.872111+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/views/ProductEdit.vue

## Purpose
Admin edit page for a single product. It fetches the admin record (`fetchProductForEdit`), builds a form with one tab per language, and saves through the products store's `updateProduct`. The `id` prop comes from the route. A plain `<script>` block gives the component the name `ProductEditPage`, because `<script setup>` can't set one.

## Key elements
- **`id` prop**: optional product identifier from the route.
- **`adminProduct` ref and `loadAdminProduct(id)`**: hold the uncached admin record (price, stock, image, translations). They are not a `useStructureCrudApi` slice.
- **`mayViewTranslations`**: true when the `EntityTranslations` route exists (`router.hasRoute`) and the session can `read` `Translation`. It gates the link to the generic translations screen.
- **`isPreorderNow`**: true when the saved `releaseDate` is later than today in the shop's time zone (`shopTimeZone`), and the product is not inactive or non-purchasable. It drives a hint that moving the date notifies buyers who already paid. It checks the date rather than `availability`.
- **`ProductEditForm`**: form shape with price, active, purchasable, releaseDate, allowBackorder, restockDate, requiresShipping, noWithdrawal, weight, taxClass, categories, tags, translations and imageUpload.
  - `translations` follows `ProductTranslationsWrite`: an object upserts a locale, `null` deletes it, and an absent key leaves it untouched.
  - `taxClass: null` resets to the shop's standard rate and is always sent.
- **`editSchema`**: `productsSchema.pick({ price, translations })` extended with the optional `imageUpload` (`imageUploadSchema`).
- **`useTranslatedEntityForm`**: returns the form state (`form`, `formErrors`, `isDirty`, `isSubmitting`, `handleSubmit`, `resetForm`), the tab state (`activeTab`, `tabErrorCounts`, `handleAddLocale`, `handleRemoveLocale`), `activateAutoHydrate`, and `handleSubmitFailure`. Its `stored` option reads `adminProduct.translations`.
- **`activateAutoHydrate(holdWhileSubmitting(...))`**: fills the form from the fetched record once both the record and `fallbackLocale` are available. Boolean flags get defaults (`active` false, `purchasable` true, `requiresShipping` true, `allowBackorder` false, `noWithdrawal` false, `taxClass` null). `categories` and `tags` are copied into fresh arrays, so edits and "Reset changes" never mutate the fetched record. Hydration is held while a submit is in flight.
- **`useBlockingError`**: provides `submitError`, `reportSubmitError`, `warnSubmit` and `clearSubmitError`. A failed save shows through `InlineErrorAlert` next to the submit button instead of a toast.
- **`useStaleRecord`**: handles a 412 response. It warns through `submitError`, and "reload latest" re-fetches the record (refreshing the `ETag`) and re-hydrates the form.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before navigating away from unsaved edits. `markSaved` lifts the guard after a save.
- **`useAxiosUploadProgress`**: supplies `uploadProgress` and `trackUpload` for `FormImageUpload` during multipart saves.
- **Store refs and calls**: `translationLocales` and `translationFallbackLocale` come from the store, and `fetchTranslationLocales()` is called on setup (it never rejects).

## Relationships
- **`src/modules/products/store.ts` (`useProductsStore`)**: supplies `fetchProductForEdit`, `updateProduct`, `loadingProductForEdit` and the translation locales.
- **`src/modules/products/schemas.ts`**: `productsSchema` is the source of the picked price and translations rules.
- **`src/modules/products/composables/use-translated-entity-form.ts`**: shared form, tab and failure-handling logic, also used by the create form.
- **`src/modules/products/composables/use-release-date-confirm.ts` and `src/modules/products/release-date.ts`**: `useReleaseDateConfirm` and `dayChange` are imported for release-date change handling. How they are used falls outside the visible part of the file.
- **`src/modules/products/translations-body.ts`**: `toFormTranslations` and `toPatchFields` convert between the record and the form/patch bodies.
- **`@/modules/shop`**: `backorderPromiseDays` and `shopTimeZone`. The time zone is used in `isPreorderNow`.
- **`@/infrastructure/*` and `@/ui/*`**: shared utilities (missing-record, stale-record, blocking-error, formatters, money, uploads, forms) and layout components such as `ItemDetailLayout`, `TranslationTabs`, `FormImageUpload` and `InlineErrorAlert`.
- **`src/modules/account/views/TwoFactorChallenge.vue`**: listed as a graph neighbor. The visible part of the file doesn't show how they interact.
- **Tests**: `product-edit-locale-race.spec.ts`, `product-edit-missing-record.spec.ts`, `product-edit-no-withdrawal.spec.ts`, `product-edit-purchasable.spec.ts`, `product-edit-release-date.spec.ts`, `product-edit-stale-record.spec.ts`, `product-edit-tax-class.spec.ts` and `product-edit-translations-link.spec.ts`, all under `src/modules/products/tests/`, cover this page.

## Notes
- Translations are only populated if the API sends `source` and `translations`, which it does for callers holding `read:Translation`.
- Removing a locale tab that existed on the fetched record sends `null` for it. Removing a tab opened this session and never saved just drops it (`handleRemoveLocale`).
- The `updateProduct` action is multipart-aware and merges. Of the form fields, `translations` is the one the PATCH merges. The rest replace.
- `releaseDate` is held as the `datetime-local` input's string (`''` means no date) and converted on submit.
