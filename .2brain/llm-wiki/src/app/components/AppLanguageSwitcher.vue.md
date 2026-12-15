---
source: src/app/components/AppLanguageSwitcher.vue
source_sha256: e97f55165a9f26f840958c3f6fdc7673d96b09e07362916724ac932c4fa57a19
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:49:44.324724+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppLanguageSwitcher.vue

## Purpose

App-bar language-switcher menu. It shows a button with the current locale code (e.g. "EN") that opens a dropdown of language choices. The switching logic and choice labels live in `use-language-switch.ts`, which the phone drawer also uses to list the same choices.

## Key elements

- **`useI18n()` → `t`**: translates the labels this menu owns (`navigation.label-language`, `navigation.label-language-current`, `navigation.label-language-current-draft`, `navigation.label-draft-language`).
- **`useLanguageSwitch()`**: supplies `languages`, `locale`, `choiceLabel`, `isDraft` and `switchLanguage`.
- **`menuOpen`** (ref): bound to `v-menu` via `v-model`. It tracks whether the menu is open.
- **`listElement`** (ref): template ref to the `v-list`. Its `$el` is queried for the first `[role="menuitem"]`.
- **`focusFirstItemOnOpen()`**: runs on `v-menu`'s `@after-enter`. If the menu is still open and focus is not already inside the list, it focuses the first menu item. This follows the WAI-ARIA APG menu-button pattern.
- **Template**:
  - The activator `v-btn` (`data-test="language-switcher"`) has a `Languages` icon, the uppercase locale code and an optional draft cue (`data-test="language-draft-cue"`).
  - The `v-list` has `role="menu"`. Each `v-list-item` has `role="menuitem"`, `:lang`, `:active` and `aria-current` for the current locale, and a `Check` icon when selected. Clicking one calls `switchLanguage(sLocale)`.
  - Test hooks: `language-option-<locale>` and `language-draft-<locale>`.

## Relationships

This file has no graph neighbors. It is self-contained within the dependency graph. It depends on external libraries (`vue-i18n`, `lucide-vue-next` icons and Vuetify components such as `v-menu`, `v-btn`, `v-list` and `v-list-item`) and on a language-switching composable, which the file's own comments describe as owning the switch and the choice labels.

## Notes

- The button's `aria-label` includes the visible locale code (WCAG 2.5.3, label in name). It switches to the `-draft` variant when `isDraft(locale)` is true.
- The button has `hidden ... sm:inline-flex`, so it is hidden on small screens. The file's comments say the phone drawer lists the same choices.
- The draft marker is translated in the viewer's language. In the list, it gets `:lang="locale"` while the item itself gets `:lang="sLocale"` (WCAG 3.1.2).
- The list is deliberately a menu of actions (`role="menu"` / `menuitem`), not a listbox. Picking an item switches the language and closes the menu.
- The focus-on-open logic and `menuOpen` guard are, per the comments, a separate copy of a fallback in a sibling nav menu component, because the two menus share no component to hold a single implementation.
