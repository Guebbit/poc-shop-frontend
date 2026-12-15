---
source: tests/unit/app/menu-focus-on-open.spec.ts
generated_at: 2026-12-14T14:39:14.252877+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/menu-focus-on-open.spec.ts

## Purpose
Vitest unit test checking that the two app-bar menus, `AppNavMenu` and `AppLanguageSwitcher`, move focus onto their first item once the menu has finished opening. It also checks that a `v-list` which renders no element (only a text node) is left alone instead of crashing on a missing `querySelector`. The menus find the list through its component instance's loosely typed `$el`.

## Key elements
- `ListKind` – `'element' | 'text'`; selects what the stubbed `VList` renders (a div with a `role="menuitem"` button, or the bare string `'only text'`).
- `openMenu(component, props, list)` – test harness. It mounts the menu attached to a real `document.body` host. It installs Vuetify and a Vue `errorHandler` that collects errors. It stubs `AppNavIconButton`, `VMenu` and `VList`. After two `nextTick`s it reads whether `document.activeElement` has `role="menuitem"`, then unmounts and removes the host. It resolves to `{ errors, focused }`.
- `VMenu` stub – on mount emits `update:modelValue` with `true`, then emits `afterEnter` on `nextTick`. This imitates the real `v-menu` after its transition ends, once the list ref is bound.
- `VList` stub – sets `inheritAttrs: false`, because a text root cannot take the attributes the menu passes.
- `menus` – table of `[name, component, props]`: `AppNavMenu` with `{ items: [], label: 'menu', icon: {} }`, and `AppLanguageSwitcher` with `{}`.
- `describe.each(menus)` – runs two cases per menu:
  - Element list: no errors, and the first item is focused.
  - Text-only list: no errors, and nothing is focused.

## Relationships
- The file's only graph neighbor, `src/infrastructure/utils/logger.ts`, is not imported or mocked here. Any link to it would be indirect, through the components under test.
- Outside the graph, it imports the components under test (`AppNavMenu.vue`, `AppLanguageSwitcher.vue`) and the `vuetify` instance, and mocks `vue-router` and `vue-i18n`'s `useI18n` (`t` returns the key), plus two infrastructure modules (`session.ts` returns no credential, `locale-overrides.ts` reports no draft language).

## Notes
- The tests only mean something because the stubs reproduce the real open sequence: model set to true, then `afterEnter` after the list ref is bound.
- The host is attached to the real document so that `document.activeElement` reflects focus.
- Failures are detected through the collected `errorHandler` errors, not through thrown exceptions.
