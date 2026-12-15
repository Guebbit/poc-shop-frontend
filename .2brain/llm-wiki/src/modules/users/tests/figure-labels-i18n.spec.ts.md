---
source: src/modules/users/tests/figure-labels-i18n.spec.ts
source_sha256: 3a9fe9ab6f0edea14f2584091f5ae48ac99848e0dde896bf4ae07140affd7758
context_sha256: 9d36eacb5a5a54513969045c3d1f9f3b24745a6b44e04ffd94683fef3a8417f1
generated_at: 2026-12-14T13:07:57.249518+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/figure-labels-i18n.spec.ts

## Purpose
A Vitest spec that checks every total the `users` module adds to the admin overview has a `figure.users.*` label in both the `en` and `it` locales. `AdminOverviewTab.vue` falls back to showing the raw key when a total has no label, and this test guards against that. The key it checks is the backend's `users.total`.

## Key elements
- `setLocale(locale)`: calls `loadLocale(locale)` from `@/i18n`, then waits for `nextTick()`, so the locale is active and reactivity has settled.
- `describe('users overview figure labels')`: the single suite.
  - `beforeAll` calls `wireModulesIntoCore()` and sets the locale to `en`.
  - `afterEach` resets the locale to `en`.
  - `it.each(['en', 'it'])`: switches to each locale and asserts `i18n.global.te('figure.users.total', locale)` is `true`.

## Relationships
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, which the suite calls once in `beforeAll`, before any locale is loaded. The file doesn't show what it does beyond its name.
- `@/i18n`: the test uses the real `i18n` instance and `loadLocale`, with no mocks.

## Notes
- It uses `te(key, locale)`, which checks whether a key exists for that specific locale. A plain translation lookup would pass for a key missing in `it`, because the fallback locale `en` would answer for it.
- `afterEach` resets the locale to `en`, so the `it` case doesn't leak into other tests.
- Only `figure.users.total` is checked. A new total would need its own key added to the test.
