---
source: src/modules/products/views/ProductEdit.vue
source_sha256: 1a349d28fc7f0ad6f664f83fc002ddf7f63f0d011d3332bc411ce7562c30b8ca
context_sha256: 626a9ead557fb378fee80f7aae17e53d69d97d1c9daf462d981e43c6c1f39118
generated_at: 2026-12-19T11:41:41.959508+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/views/ProductEdit.vue

## Purpose
Admin edit page for a single product. It fetches the admin record (`fetchProductForEdit`), hydrates a multi-language form with one tab per locale, validates it, and saves through the products store's `updateProduct`. Saves are multipart-aware, so a replacement image can be uploaded. Updates merge on the server, so only the fields sent change.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'ProductEditPage'` for devtools and `<KeepAlive>`, alongside `<script setup>`.
- **`id` prop**: the product id, which is optional and comes from the route.
- **`adminProduct`**: a ref holding the fetched record. `loadAdminProduct(id)` fetches it and stores it.
- **`mayViewTranslations`**: true only if the `EntityTranslations` route exists (`router.hasRoute`) and the session `can('read', 'Translation')`. It guards a link to the generic translations screen.
- **`isPreorderNow`**: true when the saved `releaseDate` is later than the shop's today (`shopToday` with `shopTimeZone`). It is false if the product is inactive or not purchasable. It drives a hint that moving the date notifies buyers who already paid.
- **`ProductEditForm`**: the form shape. It covers price, active, purchasable, releaseDate (a `datetime-local` string), allowBackorder, restockDate, requiresShipping, noWithdrawal, weight, `taxClass` (`null` resets to the shop's standard rate), categories, tags, `translations` (`ProductTranslationsWrite`) and `imageUpload`.
- **`editSchema`**: `productsSchema.pick({ price, translations })` extended with `imageUpload: imageUploadSchema`.
- **`useTranslatedEntityForm`**: supplies the form state, errors, dirty and submitting flags, `resetForm`, `handleSubmit`, `activateAutoHydrate`, the tab state (`activeTab`, `tabErrorCounts`, `openTags`), `handleAddLocale`, `handleRemoveLocale` and `handleSubmitFailure`. It is shared with the create form.
- **Auto-hydration**: `activateAutoHydrate(holdWhileSubmitting(...))` fills the form once both `adminProduct` and `fallbackLocale` are available. It applies defaults (`active` false, `purchasable` true, `allowBackorder` false, `requiresShipping` true, `noWithdrawal` false, `taxClass` null). It copies `categories`, `tags` and `translations` into fresh objects so "Reset changes" cannot be corrupted by edits. `translations` is built with `toFormTranslations(source, translations, fallbackLocale)`.
- **`useBlockingError`**: provides `submitError`, which is shown in `InlineErrorAlert` next to the submit button instead of a toast.
- **`useStaleRecord`**: handles a 412 response. It warns, and `reloadLatest` re-fetches the record so the next save sends a fresh `ETag`.
- **`useLeaveGuard`**: warns about unsaved changes when leaving. `markSaved` lifts the guard for a save.
- **`useAxiosUploadProgress`**: supplies `uploadProgress` and `trackUpload` for `FormImageUpload`.
- **Other helpers imported**: `useMissingRecord`, `useReleaseDateConfirm`, `dayChange`, `toPatchFields`, `toRequestBody`, and the money and format utilities. Their use falls in the part of the file not shown here.
- **Locale list**: `fetchTranslationLocales()` runs once on setup, and `translationLocales` and `translationFallbackLocale` come from the store.

## Relationships
- **`src/modules/products/store.ts`**: `useProductsStore` provides `fetchProductForEdit`, `updateProduct`, `loadingProductForEdit`, `fetchTranslationLocales` and the locale refs.
- **`src/modules/products/schemas.ts`**: `productsSchema` is the source of the picked validation rules.
- **`src/modules/products/composables/use-translated-entity-form.ts`**: form, tab and failure handling. The page passes it `stored`, `onStale` and `reportSubmitError`.
- **`src/modules/products/composables/use-release-date-confirm.ts`** and **`src/modules/products/release-date.ts`** (`dayChange`): release-date change confirmation.
- **`src/modules/products/translations-body.ts`**: `toFormTranslations` and `toPatchFields` convert between the record and the form or request body.
- **`src/modules/account/views/TwoFactorChallenge.vue`**: no interaction is visible in the shown portion.
- **Tests in `src/modules/products/tests/`**: specs named `product-edit-*` cover the locale race, missing record, no-withdrawal, purchasable, release date, stale record, tax class and translations link behaviors.

## Notes
- Removing a tab that existed on the fetched record sends `null` for that locale. Removing one opened this session and never saved just drops it (see `handleRemoveLocale`).
- `translations` is the one field the PATCH merges. `taxClass` is always sent, and `null` clears it.
- The translations link is hidden when the build has no `EntityTranslations` route, because the paired backend's `locales` module is optional.
- The record's `source` and `translations` are only returned to callers holding `read:Translation`.
- Hydration waits for the fallback locale tag, because the default-language tab is built from `source`.
