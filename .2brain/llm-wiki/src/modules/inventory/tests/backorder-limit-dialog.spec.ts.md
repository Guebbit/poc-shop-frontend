---
source: src/modules/inventory/tests/backorder-limit-dialog.spec.ts
source_sha256: ebba8a31ce010cd1bb9737754bea1319ad929b8269b284fffdd7848518b5a62d
context_sha256: 4e2d2cf1e9301aeb054d81792641aa578b11403015f68924c02de74afc4939e6
generated_at: 2026-12-14T11:18:08.404173+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/backorder-limit-dialog.spec.ts

## Purpose
Vitest spec for `BackorderLimitDialog.vue`, the dialog where staff set one product's backorder limit (or no limit). It mounts the real component with `v-dialog` stubbed and the store's `setLimit` spied. It covers the initial field value, the value that gets saved, and how a refusal is handled.

## Key elements
- `openDialog()`: helper that spies on `useInventoryStore().setLimit` (resolving with `aLevel({ backorderLimit: 5 })`) and mounts the dialog closed with `level = aLevel({ backorderLimit: 3, backordered: 2 })`. It then opens the dialog by setting `modelValue: true`, and resolves to `{ wrapper, setLimit }`.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale.
- Module-level `wireModulesIntoCore()` call, made once when the file loads.
- Test cases:
  - Opens on the current limit (`3`) and the text contains "2 are outstanding now".
  - Submitting after typing `5` calls `setLimit('p1', 5)` and emits `update:modelValue` with `[[false]]`.
  - Typing `0` saves `0`.
  - Ticking the "unlimited" checkbox saves `null`.
  - With `backorderLimit: undefined`, the "no limit" box starts checked. This test mounts the component directly instead of using `openDialog`.
  - When `setLimit` rejects with `Error('FORBIDDEN')`, the `backorder-limit-error` element shows the message and no `update:modelValue` is emitted, so the dialog stays open.
- Selectors used: `data-test` attributes `backorder-limit-field`, `backorder-limit-unlimited` and `backorder-limit-error`, plus the `form` element.

## Relationships
- `src/modules/inventory/components/BackorderLimitDialog.vue`: the component under test. It takes `modelValue` and `level` props and emits `update:modelValue`.
- `src/modules/inventory/store.ts`: supplies `useInventoryStore`, whose `setLimit` is spied on and mocked.
- `src/modules/inventory/tests/inventory-fixtures.ts`: supplies `aLevel(...)`, which builds the inventory level objects used as props and as mock return values.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore()`, which is called at import time.
- `tests/support/unit/mounted-vm.ts`: supplies `nextRenderTick(wrapper)`, awaited after each submit so the DOM updates.
- The spec also imports `i18n` and `loadLocale` from `@/i18n` and `vuetify` from `@/ui/vuetify`, and installs both as plugins.

## Notes
- `VDialog` is stubbed as `<div><slot /></div>`, so the content renders inline and no real overlay is involved.
- The tests use promise chains instead of `async`/`await`.
- The expected product id `'p1'` comes from the `aLevel` fixture default. This file doesn't set it.
- The "no limit" test saves `null` regardless of what the number field holds.
