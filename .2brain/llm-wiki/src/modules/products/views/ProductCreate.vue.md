---
source: src/modules/products/views/ProductCreate.vue
source_sha256: aaa21f7c4f6553faa02f9c4a25420765a42506c18397674b6ded1e82bdba80b9
context_sha256: 05de0ecd4fc97700eb70ac0a2fc82d99cf1cfc43e861af0e0704e945c2fe207c
generated_at: 2026-12-19T11:41:20.735289+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/views/ProductCreate.vue

## Purpose
Create-product page. It renders a form with one language tab per active locale. The fallback locale's tab is seeded and always open. The page validates the input and builds the `CreateProductBody`. It submits through the products store's `createProduct`, sending the image as multipart when one is attached. On success it shows a toast and navigates to the new product's detail page (`ProductTarget`).

## Key elements
- **Component name block**: a plain `<script>` block exports `name: 'ProductCreatePage'`. `<script setup>` can't declare a name, and the block gives the component a stable name for devtools and `<KeepAlive>`.
- **`ProductCreateForm`**: the local form interface. It holds `price` (string), `active`, `purchasable`, `releaseDate`, `allowBackorder`, `restockDate`, `requiresShipping`, `noWithdrawal`, `weight`, an optional `taxClass`, `categories`, `tags`, `translations` (`ProductTranslationsWrite`) and `imageUpload`. When `taxClass` is absent, the shop's standard rate applies, and the create body omits the key.
- **`createSchema`**: `productsSchema.pick({ price, translations })` extended with `imageUploadSchema`.
- **`useTranslatedEntityForm`**: supplies the form state, tab handling and failure handling. The form starts with `price: '0'`, `active`, `purchasable` and `requiresShipping` true, and `noWithdrawal` false. It is called with `seedFallback: true`, the `fallbackLocale`, a `formElement` getter that reads the `FormCard` ref, and `reportSubmitError`. It returns `form`, `formErrors`, `isDirty`, `handleSubmit`, `activeTab`, `tabErrorCounts`, `handleAddLocale`, `handleRemoveLocale`, `handleSubmitFailure` and more.
- **`useBlockingError`**: provides `submitError`, `reportSubmitError` and `clearSubmitError`. A failed create blocks the form in place through `InlineErrorAlert`, not through a toast.
- **`submitForm`**: clears the error, then runs `handleSubmit`. The steps inside are:
  - Builds the body with `toRequestBody('CreateProductBody', …)`.
  - Pads `price` to the shop's decimals with `normalizeAmount(price, getCurrentLocale())` and `padDecimal(…, shopMinorUnits ?? 0)`.
  - Spreads `toCreateFields(translations, fallbackLocale)`, so the default language's tab becomes the top-level `title` and `description`.
  - Sends `releaseDate` and `restockDate` as `''` when they are unset.
  - Strips `imageUpload` from the JSON body.
  - Wraps the send in `trackUpload` for progress.
  - Runs the registered after-create steps with the new product id.
  - Calls `markSaved()`, shows the success toast and calls `router.push` with `void`.
  - Ends with `.catch(handleSubmitFailure)`.
- **`createKeyed`**: sends the create through `sendKeyed` with an `Idempotency-Key` from `useIdempotencyKeys().forSubject(...)`. The subject is the JSON body plus the image's name and size. A lost response retries with the same key. Any answer mints a fresh key.
- **`useSlot('product-create-extras')`** and **`registerAfterCreate`**: other modules, such as inventory's stock field, can contribute components beside the form. Each contribution is handed `registerAfterCreate` and can register a `(productId) => Promise<void>` step to run after the product exists. The create body carries no stock.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before a half-typed form is lost. `markSaved` lifts the warning after a save.
- **Boot reads**: `fetchTranslationLocales()` and `loadShop()` are both called fire-and-forget. `loadShop` is also called here to retry a failed boot read.
- **Template building blocks**: `TranslationTabs`, `FormCard`, `FormImageUpload` and `InlineErrorAlert`. The template is cut off in the provided source, so its details aren't covered here.

## Relationships
- `src/modules/products/composables/use-translated-entity-form.ts`: provides the form, tab and failure logic. The file's header comment says the edit form shares it.
- `src/modules/products/schemas.ts`: `productsSchema` supplies the `price` and `translations` rules.
- `src/modules/products/store.ts`: supplies `createProduct`, `fetchTranslationLocales`, and the `translationLocales` and `translationFallbackLocale` refs.
- `src/modules/products/translations-body.ts`: `toCreateFields` maps the per-locale translations onto the create body.
- `src/modules/products/tests/product-create-currency.spec.ts`, `src/modules/products/tests/product-create-extras.spec.ts`, `src/modules/products/tests/product-create-locales-fallback.spec.ts`, `src/modules/products/tests/product-create-release-date.spec.ts` and `src/modules/products/tests/product-create-tax-class.spec.ts`: specs for this page. Their names point to price currency, the extras slot, locale fallback, release date and tax class.
- `src/modules/users/components/UserAccessDialog.vue` and `src/modules/account/views/TwoFactorChallenge.vue` are graph neighbors. Nothing in the visible content shows a direct interaction with them.

## Notes
- The doc comments refer to `translation-tab-errors.ts` for how a validation failure reaches the right tab's badge. That file isn't among the listed neighbors.
- The `price` field is a string and is normalized for the current locale. The decimals sent come from the shop currency (`shopMinorUnits`), for example 0 for JPY and 3 for KWD.
- After-create steps handle their own failures. A failing step never undoes the create.
- The `router.push` is deliberately not awaited, so a navigation failure can't turn a completed create into an error toast.
