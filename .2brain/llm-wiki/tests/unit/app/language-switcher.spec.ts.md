---
source: tests/unit/app/language-switcher.spec.ts
source_sha256: f8e5b56d64452d8ce93d82f2444e58d4fda8faac432faa5ec10f277cc7d3b2a5
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:38:34.518295+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/language-switcher.spec.ts

## Purpose
Unit tests that mount `AppLanguageSwitcher` directly. They check the component's own job. It renders one menu item per supported language and marks the active one. Picking a language re-enters the current route under the new locale, keeping its params and query, instead of switching in place. The app-navigation spec only mounts the switcher indirectly, as a child of `AppNavigation`.

## Key elements
- **Mocks and stubs**
  - `replace` and `push` are router stubs, re-resolved in `beforeEach` because a reset empties them.
  - `currentRoute` is `{ params: { id: '42' }, query: { tab: 'details' } }`, which the switch must preserve.
  - `persistLocalePreference` is a spy behind the mocked `sessionCredential().persistLocale`.
  - `drafts` is a hoisted `Set` that the mocked `isDraftLanguage` reads.
  - The `vue-i18n` mock's `useI18n().t` returns the key followed by `name=value` pairs, so tests can see what arguments a message received. `locale` is `ref('en')`, and `te` always returns `false`.
- **`mountSwitcher()`** mounts the component with the Vuetify plugin. It stubs `VMenu` as a plain div that renders both the activator and default slots, so the options are in the DOM without opening a menu.
- **Test cases**
  - **Options:** one option per language (`language-option-en` and `language-option-it`) inside a `role="menu"` element.
  - **Active locale:** the active option has `aria-current="true"`, and the others have none.
  - **Route switch:** clicking `it` persists the locale, then calls `replace({ params: { id: '42', locale: 'it' }, query: { tab: 'details' } })`.
  - **Fallback:** if `replace` rejects, the component calls `push('/')`.
  - **Trigger button:** it shows `EN`, and its `aria-label` is `navigation.label-language-current|code=EN`.
  - **Draft option:** a draft language gets a `language-draft-<tag>` marker. The marker's text is `navigation.label-draft-language` and it carries `lang="en"`. Non-draft options have no marker.
  - **Draft cue:** when the active language is a draft, the bar button shows `language-draft-cue` and uses the `label-language-current-draft` aria-label.
  - **Draft preview:** choosing a draft language still calls `replace`, but does not call `persistLocale`.

## Relationships
No graph neighbors are listed, so there are no tracked dependency-graph relationships. The file's own imports and mocks are the component under test, the Vuetify plugin, and mocks of `vue-router` and `vue-i18n` (the latter keeping the real module apart from `useI18n`). Mocks also cover two infrastructure modules, one providing `isDraftLanguage` and one providing `sessionCredential`.

## Notes
- The test names `en` and `it` as supported languages, and `en` as the active locale.
- Several tests return promises (`trigger('click').then(...)`) instead of using `async`/`await`.
- The fallback test uses `vi.waitFor`, since the `push('/')` call happens after the rejected `replace` settles.
- The draft rule is that a draft language is previewed for the session only. The choice is not saved on the account.
