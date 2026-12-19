---
source: src/modules/inventory/components/OpeningStockField.vue
source_sha256: c806868842b9fe023bbcbcf66ad35b7b17fc45315d392f49ee193c6940bba7be
context_sha256: b83fd25e804eb9a0d9f64775a379ae91d455a8ebd2dd510afee3c70e1a968400
generated_at: 2026-12-19T11:25:04.752473+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/OpeningStockField.vue

## Purpose
The opening-stock input of the product create form. The inventory module contributes it to the `product-create-extras` slot through its manifest, so the products module owns the form and never imports inventory. Stock is not a product field, so the create body carries none. This component asks the form to run a step once the product exists, and that step books the typed count as stock through the inventory store.

## Key elements
- **Props:** `registerAfterCreate(step)` comes from the create form. `step` is `(productId: string) => Promise<void>`.
- **`openingStock`:** a `ref(0)` bound to the input. Zero means "no opening stock".
- **After-create step:** registered once at setup. It resolves without doing anything if the session lacks `create:StockMovement` or the quantity is falsy or below 1. Otherwise it calls `receive(productId, quantity, t('opening-stock-field.note'))`. On failure it shows a toast with `opening-stock-field.failed`.
- **Template:** a `v-number-input` with `min=0`, `step=1`, `precision=0`, stacked controls, and `data-test="product-on-hand-field"`. It renders only if `session.can('create', 'StockMovement')`.

## Relationships
- `src/modules/inventory/store.ts`: `useInventoryStore().receive` books the stock. Per its comment, it keeps its own `Idempotency-Key` across a retry.
- `src/modules/inventory/index.ts`: the module manifest that contributes this component to the `product-create-extras` slot, per the file's header comment.
- `src/modules/inventory/tests/opening-stock-field.spec.ts`: the spec for this component. Its contents are not visible here.

## Notes
- A failed receipt is swallowed after the toast. The product stays at zero stock, which the file treats as a valid state, and the message tells the user to add stock from the Inventory page.
- The permission check runs twice, in the template and in the step, so a caller without the permission never sees the field and never triggers a receipt.
- `registerAfterCreate` is called once during setup. An ESLint disable comment notes that the function itself does not change.
