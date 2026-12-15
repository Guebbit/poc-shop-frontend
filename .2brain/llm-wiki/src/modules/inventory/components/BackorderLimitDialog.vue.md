---
source: src/modules/inventory/components/BackorderLimitDialog.vue
source_sha256: 896734f438a3c6abd20fa0e5393f831e54a4d6ef35cd98910908d168f5fd1698
context_sha256: 55f0a996fe39c3ea92d85c95f876fb9419d895a85f5fc0373429248cbefb7b70
generated_at: 2026-12-14T11:14:05.475255+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/BackorderLimitDialog.vue

## Purpose
A dialog where staff set the maximum number of units of one product that may be owed at once (preorder or backorder). The number is absolute (`0` closes it) and may be below the quantity already outstanding. Existing orders stay and only new ones are refused, and the hint text says so. The dialog makes its own store call and shows a refusal inside itself.

## Key elements
- **Props**: `level: InventoryLevel` is the board row being edited. Its `title` appears in the dialog heading. Its `backorderLimit` seeds the form, and its `backordered` feeds the "outstanding" hint.
- **`v-model` (`isOpen`)**: required boolean controlling visibility.
- **`limit`**: `ref<number | undefined>`, the typed value. It is `undefined` while the field is empty.
- **`unlimited`**: `ref<boolean>`. It starts `true` when `level.backorderLimit` is `undefined`. The checkbox toggles it, and when it is set the number field is disabled.
- **`watch(isOpen)`**: each time the dialog opens, it resets `limit` and `unlimited` from the current `level` and clears any error.
- **`submit()`**:
  - It does nothing if the field is empty and "unlimited" is off.
  - Otherwise it calls `inventoryStore.setLimit(productId, null | number)`. It sends `null` when unlimited, which means no cap.
  - On success it shows a toast (`backorder-limit-dialog.success`) and closes the dialog.
  - On failure it passes the error to `reportLimitError`, which shows it in `InlineErrorAlert` and leaves the dialog open.
- **Template**: a `DialogShell` (width `DIALOG_MAX_WIDTH.form`) holding a form. The form has an unlimited checkbox, a `v-number-input` (min 0, step 1, precision 0), the error alert, and Cancel and Save buttons. Save is disabled while `loading` is true or while the field is empty and "unlimited" is off.
- **`data-test` hooks**: `backorder-limit-dialog`, `-unlimited`, `-field`, `-error`, `-cancel` and `-submit`.

## Relationships
- **`src/modules/inventory/store.ts`**: it uses `useInventoryStore()` for `setLimit` and reads the `loading` flag through `storeToRefs`.
- **`src/modules/inventory/components/StockBoard.vue`**: this is the parent that supplies the `level` row and the open state. The two share `stock-board.spec.ts` coverage.
- **`src/modules/inventory/tests/backorder-limit-dialog.spec.ts`**: the dialog's own tests.
- **`src/modules/inventory/tests/stock-board.spec.ts`**: the board's tests, which cover this dialog alongside `StockBoard.vue`.
- **`src/modules/inventory/index.ts`**: the module's entry point. The file content does not show how it uses this component.
- **`src/infrastructure/utils/logger.ts`**: it is a graph neighbor, but this file does not import it. Any link is indirect.
- **Other imports**: `DialogShell`, `InlineErrorAlert`, `useBlockingError` and `DIALOG_MAX_WIDTH` from the shared UI and infrastructure layers. It also uses `useNotificationsStore` from `@guebbit/vue-toolkit`, plus vue-i18n for text.

## Notes
- `limit` and `unlimited` are seeded once from props, with the `vue/no-setup-props-reactivity-loss` lint rule disabled on purpose. The form owns its state after that, and only reopening the dialog resets it.
- `loading` is the store-wide flag, so any inventory call in flight disables Save, not only this one.
- `submit` returns a promise and catches errors itself. Callers do not need to handle rejections.
- If `limit` is somehow `undefined` while "unlimited" is off, the code falls back to `0`. The early return and the disabled button normally prevent that case.
