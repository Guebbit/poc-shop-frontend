---
source: src/modules/inventory/tests/opening-stock-field.spec.ts
source_sha256: b31a4acbbb5b6519b340018981e733e9247436ee76826beeb67d20e3f7b97946
context_sha256: e5d426cb2d46538cec2de69fff82628a63742271c1447bf7165ae28587dc484d
generated_at: 2026-12-14T11:19:45.685908+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/opening-stock-field.spec.ts

## Purpose
Vitest spec for `OpeningStockField`, the opening-stock input that the product create form hosts through its `product-create-extras` slot. Stock isn't a product field, so the component registers an "after create" step with the form. That step books the typed count through the inventory store once the product exists. The spec checks that access is gated on the stock key and that failures can't undo the product creation.

## Key elements
- `wireModulesIntoCore()` is called at module load to wire modules into the core.
- `beforeEach` sets a fresh Pinia and loads the `en` locale.
- `mountFieldAs(abilities)` signs in a fake viewer (`editor`) with the given tenant abilities (`[action, subject]` pairs). It spies on `useInventoryStore().receive` (mocked to resolve) and mounts the component with a `registerAfterCreate` prop that collects steps. It returns `{ wrapper, steps, receive }`.
- `typeCount(wrapper)` types `5` into `[data-test=product-on-hand-field] input` and flushes promises.
- The `describe('OpeningStockField')` block has four tests:
  - The field renders only for a caller with `['create', 'StockMovement']`. A caller with only `['create', 'Product']` gets nothing.
  - After a count is typed, running the registered step with `'p2'` calls `receive('p2', 5, 'Opening stock')`.
  - With no count typed, or with a caller lacking the stock key, running the step doesn't call `receive`.
  - If `receive` rejects (`Network Error`), the step still resolves to `undefined`.

## Relationships
- `src/modules/inventory/components/OpeningStockField.vue` is the component under test. It is mounted with Vuetify and i18n plugins and a `registerAfterCreate` prop.
- `src/modules/inventory/store.ts` supplies `useInventoryStore`. Its `receive` action is spied on and mocked, so no real receipt is made.
- `tests/support/unit/fake-session.ts` supplies `signInForTest`, which is used when setting up the viewer.
- `tests/support/unit/wire-modules.ts` supplies `wireModulesIntoCore`.

## Notes
- The field is expected to register its step even when the caller lacks the stock key. The keyless test calls `steps[0]` and expects no `receive`.
- The tests return promises instead of using `async`/`await`.
