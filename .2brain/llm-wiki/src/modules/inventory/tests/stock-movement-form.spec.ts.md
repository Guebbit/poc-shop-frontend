---
source: src/modules/inventory/tests/stock-movement-form.spec.ts
source_sha256: 051667222685bad41066d1dc84acd1a092bfefff0fa3ab4d030ec8c93e4a5ba6
context_sha256: fd0b6b53e1248e86d442f25df8754bd6a7801fbc20b5779f8945c5b6a7e2ab2e
generated_at: 2026-12-14T11:20:59.834569+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/stock-movement-form.spec.ts

## Purpose
Vitest spec that mounts the real `StockMovementForm.vue` once per `mode` (`receipt` and `adjust`) to show the two schema branches differ. A receipt refuses a non-positive amount. An adjustment refuses a zero delta but passes a negative one through unchanged.

## Key elements
- **`wireModulesIntoCore()`**: called at module load, before the mocks and tests.
- **`vi.mock('@api', ...)`**: keeps the real `@api` exports but replaces `searchProducts` with a `vi.fn()`. The composable behind the product field calls it on mount (debounced). Mocking it avoids a pending request and timer after a test ends.
- **`V_AUTOCOMPLETE_STUB`**: replaces Vuetify's `v-autocomplete` with a native `<select>` that has one option (`p1`, "Widget"). The product field can then be filled with `setValue`, and the amount schema still runs against the real component.
- **`mountForm(mode)`**: mounts the form with `vuetify` and `i18n` plugins and the `VAutocomplete` stub.
- **`submitAmount(wrapper, amount, dataTestPrefix)`**: selects product `p1`, types the amount into `[data-test=receipt-quantity] input` or `[data-test=adjust-delta] input`, then submits the `form`.
- **`beforeEach`**: sets a fresh Pinia, makes `searchProducts` resolve with an empty page, and awaits `loadLocale('en')`.
- **Receipt cases**:
  - A quantity of `-5` shows "A delivery is at least one whole unit", and `receive` is not called.
  - A quantity of `2.5` does not call `receive`.
- **Adjustment cases**:
  - A delta of `0` shows "A correction is a whole number other than zero", and `adjust` is not called.
  - A delta of `2.5` does not call `adjust`.
  - A delta of `-3` calls `adjust` with `('p1', -3, undefined)`, so the sign is kept.

## Relationships
- **`src/modules/inventory/components/StockMovementForm.vue`**: the component under test. It is mounted with a `mode` prop, and its `data-test` hooks are `receipt-product`, `receipt-quantity`, `adjust-product` and `adjust-delta`.
- **`src/modules/inventory/store.ts`**: `useInventoryStore` supplies the `receive` and `adjust` actions. The tests spy on them to check whether a submit reaches the store. `adjust` is mocked to resolve in the negative-delta case.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore`, which sets up module wiring for the test run.

## Notes
- The `.int()` cases only assert that the store action is not called. They don't check an error message.
- The stub replaces only the product picker. Validation and submit logic run in the real component.
