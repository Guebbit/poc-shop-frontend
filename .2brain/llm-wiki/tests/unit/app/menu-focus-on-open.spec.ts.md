---
source: tests/unit/app/menu-focus-on-open.spec.ts
source_sha256: 30cf55acffaf36653667f0d4ebf2ccd6e622f44dc14181408baece78fd50bcc0
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-19T12:15:13.514262+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/menu-focus-on-open.spec.ts

## Purpose
Unit test verifying that the two app-bar menus (`AppNavMenu`, `AppLanguageSwitcher`) move focus onto their first item after the menu finishes opening. It also verifies that when the list rendered no element (for example a bare text node), the menus leave it alone and raise no error, instead of crashing on a missing `querySelector`. The menus locate the list through its component instance's loosely typed `$el`.

## Key elements
- `ListKind` — `'element' | 'text'`. It selects what the stubbed `v-list` renders: a div containing a `role="menuitem"` button, or the plain string `'only text'`.
- `openMenu(component, props, list)` — the test harness:
  - Mounts the component attached to a real `document.body` host.
  - Installs the Vuetify plugin and a Vue `errorHandler` that collects errors.
  - Stubs `AppNavIconButton`, `VMenu` and `VList`.
  - Waits two `nextTick`s, then checks whether `document.activeElement` has `role="menuitem"`.
  - Unmounts, removes the host, and returns `{ errors, focused }`.
- `VMenu` stub — on mount it emits `update:modelValue` with `true`. It then emits `afterEnter` in a `nextTick`, after the list's ref is bound. This imitates the real `v-menu` firing `afterEnter` once its transition ends.
- `VList` stub — sets `inheritAttrs: false`, because a text root has nowhere to put the attributes the menu passes.
- `menus` — table of `[name, component, props]` for `AppNavMenu` (`items: []`, `label`, `icon`) and `AppLanguageSwitcher` (no props).
- `describe.each(menus)` — runs two cases per menu:
  - With an element list, focus lands on the first item and no errors are raised.
  - With a text list, no errors are raised and nothing is focused.

## Relationships
- The only graph neighbor is `src/infrastructure/utils/logger.ts`. The test file doesn't import it or reference it directly, so there is no direct interaction.
- The test's own imports and mocks (the two menu components, the shared Vuetify plugin, `vue-router`, session and locale-override modules, `vue-i18n`) are not graph neighbors of this file.

## Notes
- The `vue-i18n` mock keeps the original module exports and overrides only `useI18n`. The mocked `t` returns the key and `te` returns `false`.
- The test mounts into the real document (`attachTo`) because focus checks need an attached DOM.
- The `void nextTick(...)` call carries an eslint-disable comment for `no-floating-promises`.
