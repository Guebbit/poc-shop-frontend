---
source: src/modules/inventory/tests/figure-labels-i18n.spec.ts
source_sha256: 7fe126caf2c91f9007efae5505d7b8048101e6524c811db3ee36eab65c689d63
context_sha256: 9d36eacb5a5a54513969045c3d1f9f3b24745a6b44e04ffd94683fef3a8417f1
generated_at: 2026-12-14T11:19:12.104237+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/figure-labels-i18n.spec.ts

## Purpose
A Vitest spec that guards against missing i18n labels for the totals the `inventory` module adds to the admin overview. `AdminOverviewTab.vue` falls back to the raw key when a total has no label, so this test fails first if a `figure.inventory.*` label is missing in either locale. The totals correspond to the backend keys `inventory.lowStock` and `inventory.unitsReserved`.

## Key elements
- `setLocale(locale)`: calls `loadLocale(locale)` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `describe('inventory overview figure labels')`: the single suite.
  - `beforeAll`: calls `wireModulesIntoCore()`, then sets the locale to `en`.
  - `afterEach`: resets the locale to `en`.
  - `it.each(['en', 'it'])`: switches to each locale and, for `lowStock` and `unitsReserved`, asserts that `i18n.global.te('figure.inventory.<name>', locale)` is `true`.

## Relationships
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`. The suite calls it once in `beforeAll`, before any locale is loaded.
- `@/i18n`: supplies `loadLocale` and the real `i18n` instance. The test runs against this instance rather than a mock.

## Notes
- The check uses `te(key, locale)`, which asks whether the key exists in that specific locale, rather than translating it. The module comment says this is deliberate. The fallback locale `en` would answer for a key that `it` lacks, so a plain translation would pass despite a missing Italian label.
- New totals need their name added to the hard-coded `['lowStock', 'unitsReserved']` list in the test.
- The `afterEach` reset to `en` keeps the active locale from leaking between cases.
