---
source: src/modules/orders/tests/order-edit-view.spec.ts
source_sha256: a7d6d282f2d8d6b348a9a2b071fb53bda48915385cee46419badf645a4e9986c
context_sha256: 49e376fdc0e87aa85d4cd9dee2ba5f39a12b9fcf8ae784d5c741eea245fcb310
generated_at: 2026-12-14T11:59:10.961093+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/order-edit-view.spec.ts

## Purpose
Unit spec that mounts the real `OrderEdit.vue` page against a real memory-history router. It checks that the page gets its controls (cancel, refund, and so on) from the order's `actions`. An order that arrives from the list cache already carries `actions`, so the page offers its moves without a second fetch. It uses the same template as `product-view.spec.ts` and `wishlist-view.spec.ts`: a real router over `collectModuleRoutes(enabledModules)`, with the store's watch stubbed.

## Key elements
- **`vi.mock('@/modules/payments', …)`** replaces the payments barrel. Importing past the barrel would fire an unmocked HTTP call from `useOrderRefund`. Reaching the payments store directly is also forbidden by `eslint-plugin-boundaries`. The mock provides:
  - `PaidOutsideFields`, a small stand-in with the same `v-model` and `data-test` hooks.
  - `useOrderRefund`, which returns the mocked refs and spies below.
  - `RecordOfflinePaymentForm` and `OrderDisputes`, both stubbed as plain divs because they read the payments store.
- **Mock state and spies:**
  - Refs: `mockCanRefund`, `mockCanRecordLateTransfer`, `mockRefundLoading`, `mockSettleable`.
  - Spies: `refund`, `refreshPayment`, `settle`.
  - All are reset in `beforeEach`.
- **`router`** is a real `createRouter` with `createMemoryHistory`. It has a `/:locale` parent route whose children come from `collectModuleRoutes(enabledModules)`.
- **`signInAsAdmin(abilities?)`** signs in through `signInForTest`, sets an admin viewer, and sets tenant abilities. The default is `[['create', 'Payment']]`.
- **`anAction(overrides)`** builds an `OrderActions` object with every flag false and `overrideStatus` empty.
- **`anOrder(overrides)`** builds a minimal `Order`: pending, unpaid, EUR, with default `actions`.
- **`mountFromListCache(detailOrder)`** does the following:
  - Spies on `watchOrder` and returns `noopWatchHandle`.
  - Seeds the orders store with `addOrder` and sets `selectedOrderId`.
  - Stubs `fetchOrder` and mounts `OrderEdit` with the router, vuetify and i18n plugins.
  - Returns `{ wrapper, fetchOrder }`.
- **`mountRefundable()`** signs in as admin, sets `mockCanRefund` to true, and mounts a pending order with `cancel: true`. It resolves to the wrapper after two `nextTick`s.
- **Test groups visible:**
  - `a list-cache arrival gains actions`: Cancel is enabled when `actions.cancel` is true. Cancel and Cancel-and-refund are disabled when it is false.
  - `refunding`: the Refund button is disabled only while `mockRefundLoading` is true.
  - `a partial refund`: a refund with an empty amount calls `refund(undefined, undefined)`. A refund with a typed amount is also tested.

## Relationships
- **`src/modules/orders/views/OrderEdit.vue`** is the component under test.
- **`src/modules/orders/store.ts`** provides `useOrdersStore`. The spec spies on `watchOrder` and `fetchOrder`, and seeds the store with `addOrder` and `selectedOrderId`.
- **`src/modules/orders/tests/order-fixtures.ts`** provides `anOrderListItem`, which is imported.
- **`tests/support/unit/wire-modules.ts`** provides `wireModulesIntoCore()`, called at module load.
- **`tests/support/unit/fake-session.ts`** provides `signInForTest`, used by `signInAsAdmin`.
- **`tests/support/unit/watch-handle.ts`** provides `noopWatchHandle`, the stub return for `watchOrder`.
- **`tests/support/unit/fixtures.ts`** provides `aProblem`, which is imported.
- **`tests/support/unit/mounted-vm.ts`** provides `emitOn`, which is imported.

## Notes
- The `fetchOrder` spy must be installed before mounting. The page destructures its actions off the store at setup time, so a later spy would not take effect.
- `status` is not a form field. The tests assert on the cancel, refund and override controls through `data-test` selectors such as `button-cancel-only`, `button-refund-only` and `button-cancel-and-refund`. They do not assert on a status select.
- The spec's router has no guard. `OrderEdit`'s route is `access: 'admin'` in the real router, but `signInAsAdmin` does not enforce that here.
- The tests wait on `nextTick()` twice before asserting, because `actions` only lands after the forced re-fetch's promise resolves and Vue re-renders.
- `beforeEach` creates a fresh Pinia, loads the `en` locale, and pushes `/en/orders/o1/edit`.
