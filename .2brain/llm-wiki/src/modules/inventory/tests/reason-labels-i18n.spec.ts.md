---
source: src/modules/inventory/tests/reason-labels-i18n.spec.ts
source_sha256: b7bfe627179e54dcb74364d668e751a3dbb39a8252ae7c303fdd0a400dc5cead
context_sha256: 9d36eacb5a5a54513969045c3d1f9f3b24745a6b44e04ffd94683fef3a8417f1
generated_at: 2026-12-14T11:20:28.335394+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/reason-labels-i18n.spec.ts

## Purpose
A Vitest regression test that checks every `StockMovementReason` value from the API contract has an `inventory-page.reason-*` i18n label in both the `en` and `it` locales. `MovementLedger.vue`'s filter and ledger rows use this key pattern. `restock` once shipped in the enum without a label, so the UI showed the raw key.

## Key elements
- `setLocale(locale)`: calls `loadLocale` and then `nextTick()`, so the locale is active and reactivity has settled before assertions.
- `describe('inventory reason labels')`:
  - `beforeAll`: calls `wireModulesIntoCore()`, then sets `en`.
  - `afterEach`: resets the locale to `en`.
  - `it.each(['en', 'it'])`: sets the locale. For each value in `Object.values(StockMovementReason)`, it builds `inventory-page.reason-${reason}` and asserts `i18n.global.t(key)` is not equal to the key.

## Relationships
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, which the test calls in `beforeAll`. The test needs it so the inventory module's messages are registered with the core i18n before the real `i18n` instance is queried.
- Also imports `loadLocale` and `i18n` from `@/i18n`, and `StockMovementReason` from `@api`.

## Notes
- The test uses the real i18n instance with no mocks. vue-i18n returns the key itself for a missing translation, so `t(key) === key` signals a missing label.
- Adding a new `StockMovementReason` value requires adding its label to both locales, or this test fails.
- `afterEach` resets the locale to `en` so the `it` run doesn't leak into other tests.
