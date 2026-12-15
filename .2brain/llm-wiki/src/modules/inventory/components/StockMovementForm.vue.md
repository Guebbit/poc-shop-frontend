---
source: src/modules/inventory/components/StockMovementForm.vue
source_sha256: 9361f0df99e5ebc6a03f87bb34babc26b347128c086b08f2fa7f7ba4ec1ab427
context_sha256: caa8ec3567768fa41cefd07d51806c883a312f325b2752579ebe4adaab228c7a
generated_at: 2026-12-14T11:15:38.637418+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/StockMovementForm.vue

## Purpose
A form for the two inventory counter writes: a **receipt** (strictly positive quantity) and an **adjustment** (signed, non-zero delta). The component is instantiated once per `mode` instead of using a runtime sign toggle, so a mis-click cannot turn a delivery into a correction. It validates input, calls the inventory store, and reports the outcome.

## Key elements
- **`mode` prop** (`'receipt' | 'adjust'`): selects the schema, default amount, labels, button color, `data-test` ids and which store action runs.
- **`isReceipt`** (computed): drives all mode branching in the script and template.
- **`schema`** (computed Zod object): `productId` is a non-empty string. `amount` is an integer, at least 1 for a receipt, or a non-zero integer for an adjustment. `note` is a string. Error messages come from i18n keys.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`): supplies `form`, `formErrors`, `showFormErrors`, `handleSubmit` and `applyServerErrors`.
  - The form is seeded with `productId: ''`, `amount` 10 (receipt) or -1 (adjust), and `note: ''`.
  - It revalidates when the locale changes.
  - On invalid submit it shows a `generic.fix-errors` toast.
- **`useProductPicker` / `useProductPickerPin`**: provide the autocomplete's `query`, `options` and `pin`. The pin keeps the selected product resolvable in the options after later searches.
- **`useBlockingError`**: provides `submitError`, `reportSubmitError` and `clearSubmitError`, shown inline through `InlineErrorAlert`.
- **`submitForm`**: clears the inline error, then calls `inventoryStore.receive` or `inventoryStore.adjust` with `note || undefined`.
  - On success it toasts a message with the returned `available` count and clears `note`.
  - On failure it calls `applyServerErrors`, which maps field errors onto fields. Any unmapped error goes to `reportSubmitError`.
- **Template**: a `v-card` containing a `novalidate` form with a server-searched `v-autocomplete` (`no-filter`), a number `v-text-field`, a note field, a submit button disabled while `loading`, and `InlineErrorAlert`.
- **Separate `<script>` block**: sets `name: 'StockMovementForm'` for devtools and `<KeepAlive>`, because `<script setup>` cannot declare a name.

## Relationships
- **`src/modules/inventory/store.ts`**: `useInventoryStore` supplies `receive`, `adjust` and the `loading` flag, which the component reads through `storeToRefs`.
- **`src/modules/inventory/composables/use-product-picker.ts`**: supplies the product search and pin behavior. It uses `POST /products/search` rather than the products store's first-page-only list.
- **`src/infrastructure/utils/logger.ts`**, **`src/modules/inventory/index.ts`**, **`src/modules/inventory/views/InventoryLedger.vue`**, **`src/modules/inventory/tests/stock-movement-form.spec.ts`**, **`src/modules/account/views/TwoFactorChallenge.vue`**: graph neighbors. This file's code shows no direct import of the logger or of `TwoFactorChallenge.vue`. `InventoryLedger.vue` and `index.ts` are presumably where the form is used or exported. The spec presumably targets the `data-test` ids.

## Notes
- A 409 on an adjustment means the correction would leave fewer units than are already reserved. It has no field, so it appears in the inline alert next to the submit button instead of the toast queue. The server's message is shown verbatim because it already names the fix.
- Each `data-test` id has a `receipt-*` and an `adjust-*` variant. For example, `receipt-submit` and `adjust-submit`.
- `props.mode` is read once to seed the form, with an ESLint disable for `vue/no-setup-props-reactivity-loss`. Changing `mode` on a mounted instance changes the schema and labels but does not reseed the amount, so each mode should get its own instance.
- Adjustments show a persistent hint (`hint-delta`). Receipts set `min=1` on the number input.
