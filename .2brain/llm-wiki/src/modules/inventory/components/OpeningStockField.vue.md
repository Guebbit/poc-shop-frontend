---
source: src/modules/inventory/components/OpeningStockField.vue
generated_at: 2026-12-14T11:14:42.934748+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/OpeningStockField.vue

## Purpose
The opening-stock input of the product create form. The inventory module contributes it to the `product-create-extras` slot through its manifest, so the products module owns the form and never imports inventory. Stock is not a product field, so the create body carries none. The field instead asks the form to run a step once the product exists, and that step books the count through the inventory store.

## Key elements
- **`registerAfterCreate` prop**: a function supplied by the create form. It takes a step `(productId: string) => Promise<void>` to run after the product is created. The component calls it once at setup.
- **`openingStock` ref**: the typed count, starting at `0`. Zero means no opening stock.
- **After-create step**:
  - It resolves without doing anything if the session lacks `create:StockMovement`, or if the quantity is empty or below 1.
  - Otherwise it calls `receive(productId, quantity, t('opening-stock-field.note'))`.
  - If the receipt fails, it shows a toast with `opening-stock-field.failed` through `addMessage` and does not rethrow.
- **Template**: a `v-number-input` (min 0, step 1, precision 0, stacked controls) with `data-test="product-on-hand-field"`. It renders only when `session.can('create', 'StockMovement')` is true.

## Relationships
- `src/modules/inventory/store.ts`: the component uses `useInventoryStore().receive`, which the doc comment says keeps its own `Idempotency-Key` across a retry.
- `src/modules/inventory/index.ts`: the module manifest that contributes this component to the `product-create-extras` slot (per the file's doc comment).
- `src/modules/inventory/tests/opening-stock-field.spec.ts`: the spec for this component.

## Notes
- A failed receipt leaves the product at zero stock, which is a valid state. The user is told to add stock from the Inventory page.
- The permission is checked twice, in the template and inside the step, so a caller without `create:StockMovement` never sees the field and never triggers a receipt. The check uses `useSessionStore().can(...)` from `@/infrastructure/session.ts`.
- Failed receipts are reported through `useNotificationsStore().addMessage` from `@guebbit/vue-toolkit`.
- The `registerAfterCreate` call sits behind an eslint-disable for `vue/no-setup-props-reactivity-loss`. The comment says the function is registered once and does not change.
