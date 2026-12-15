---
source: src/modules/products/views/ProductCreate.vue
source_sha256: 0d2b3e25b713b2b5b8c2f0ea56067121957d8faf571fc4b00aa3e0b4f2d48d84
context_sha256: 05de0ecd4fc97700eb70ac0a2fc82d99cf1cfc43e861af0e0704e945c2fe207c
generated_at: 2026-12-14T12:32:27.533169+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/views/ProductCreate.vue

## Purpose
The "create product" page of the products module. It renders a multi-language form with one tab per active locale. The fallback locale's tab is seeded first and always stays open. The form validates the input and builds the `CreateProductBody` request body. It submits that body through the products store's `createProduct`, then redirects to the new product's detail page (`ProductTarget`).

## Key elements
- **`<script>` block**: declares the component name `ProductCreatePage`.
- **`ProductCreateForm` interface**: the form shape. It holds price, active, purchasable, releaseDate, allowBackorder, restockDate, requiresShipping, noWithdrawal, weight, an optional `taxClass`, categories, tags, `translations: ProductTranslationsWrite` and `imageUpload`.
- **`createSchema`**: `productsSchema.pick({ price, translations })` extended with `imageUpload: imageUploadSchema`.
- **`useTranslatedEntityForm(...)`**: supplies the form state, validation errors, dirty/submitting flags, `handleSubmit`, the tab controls (`openTags`, `activeTab`, `tabErrorCounts`, `handleAddLocale`, `handleRemoveLocale`) and `handleSubmitFailure`. It is configured with:
  - initial values: price `'0'`, `active` and `purchasable` true, `requiresShipping` true, `noWithdrawal` false, empty `translations`.
  - `seedFallback: true` and the `fallbackLocale` ref.
  - a getter for the `FormCard`'s `formElement`.
- **`submitForm`**: clears the blocking error, then runs `handleSubmit`. The submit callback does the following:
  - pads the price to `shopMinorUnits` decimals (via `normalizeAmount` and `padDecimal`).
  - defaults `releaseDate` and `restockDate` to `''`.
  - spreads `toCreateFields(translations, fallbackLocale)` into the body.
  - passes the body through `toRequestBody('CreateProductBody', …)`.
  - sends it via `trackUpload`, which wraps `createKeyed`.
  - runs the after-create steps, then calls `markSaved`, shows a success toast and pushes the router.
  - any failure goes to `handleSubmitFailure`.
- **`createKeyed`**: calls `createProduct` through `sendKeyed` with an idempotency key. The key comes from `useIdempotencyKeys().forSubject(...)`, and its subject is the JSON body plus the image's name and size.
- **`useSlot('product-create-extras')` / `registerAfterCreate`**: lets other modules contribute components beside the form. Each contribution receives `registerAfterCreate` and may register a step that runs with the new product id once the create succeeds.
- **`useBlockingError`**: provides `submitError`, `reportSubmitError` and `clearSubmitError`. A failed create is shown in place through `InlineErrorAlert`, not as a toast.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before navigating away from unsaved input. `markSaved` lifts the guard.
- **`useAxiosUploadProgress`**: feeds image upload progress to `FormImageUpload`.
- **`fetchTranslationLocales()` and `loadShop()`**: fire-and-forget calls at setup. The first loads the locales and fallback locale. The second loads the shop currency and `shopMinorUnits`, retrying a failed boot read.
- **Template**: uses `FormCard`, `TranslationTabs`, `FormImageUpload` and `InlineErrorAlert`. It renders no form until the locale manifest has loaded. The rest of the template is not covered here.

## Relationships
- `src/modules/products/composables/use-translated-entity-form.ts`: provides the form, tab and failure-handling logic, which the edit form also uses.
- `src/modules/products/schemas.ts`: `productsSchema` supplies the `price` and `translations` validation rules.
- `src/modules/products/store.ts`: `useProductsStore` provides `createProduct`, `translationLocales`, `translationFallbackLocale` and `fetchTranslationLocales`.
- `src/modules/products/translations-body.ts`: `toCreateFields` turns the per-locale tabs into the top-level title and description of the request.
- `src/modules/products/tests/product-create-currency.spec.ts`, `product-create-extras.spec.ts`, `product-create-locales-fallback.spec.ts`, `product-create-release-date.spec.ts` and `product-create-tax-class.spec.ts` (all in `src/modules/products/tests/`): tests for the behaviors above. The names suggest they cover currency padding, the extras slot, fallback-locale handling, release dates and the tax class.
- `src/modules/users/components/UserAccessDialog.vue` and `src/modules/account/views/TwoFactorChallenge.vue`: they are neighbors in the dependency graph. The visible part of this file shows no direct interaction with them.

## Notes
- Stock is not a product field. The create body carries no stock, and the `inventory` module contributes the stock field through the `product-create-extras` slot and its after-create step.
- An after-create step handles its own failure. It never undoes the create.
- A lost response is retried with the same `Idempotency-Key`, so a retry cannot create a second product. The image's name and size are part of the key's subject because the server's fingerprint does not see the image.
- `taxClass` is omitted on create to mean the shop's standard rate. An edit sends `null` for that meaning.
- `router.push` is fire-and-forget, so a failed navigation does not turn a completed create into an error toast.
- A per-language 422 error is routed to the tab it names through the shared failure handler. The file's header comment points to `translation-tab-errors.ts` for how.
