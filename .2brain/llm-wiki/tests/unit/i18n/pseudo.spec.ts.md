---
source: tests/unit/i18n/pseudo.spec.ts
generated_at: 2026-12-19T12:17:55.416919+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/i18n/pseudo.spec.ts

## Purpose
Vitest suite for the pseudo-locale `en-XA`, run against the app's real vue-i18n instance. It checks what the pseudo-localization hook does to plain, `{named}`, plural, `@:link` and `<i18n-t>` messages. It also checks what the hook leaves alone, and that `en-XA` is never offered as a selectable language.

## Key elements
- `ENGLISH`: a small dictionary with one message of each shape: `greet` (named), `apples` (plural), `seeGreet` (`@:greet` link), `rich` (slot placeholder `{link}`) and `plain`.
- `beforeEach`: saves a copy of `loadedLanguages`, calls `installPseudoLocale(ENGLISH)`, then `changeLanguage(PSEUDO_LOCALE)`.
- `afterEach`: switches back to `en`, restores `loadedLanguages` to its saved contents, and clears the post-translation handler with `i18n.global.setPostTranslationHandler(null)`.
- `pseudo(english)`: the expected-output helper. It runs `pseudoLocalizeString` with the `accented` strategy over the finished English text and wraps the result in a single `⟦…⟧` pair.
- `en-XA: t()` tests:
  - A plain message is accented and bracketed once.
  - A named placeholder is filled in before accenting, so none is left.
  - The correct plural branch is rendered.
  - A `@:link` resolves to the host message.
  - `te()` returns true for known keys and false for unknown ones.
- `en-XA: <i18n-t>` test: mounts a component with a slot. The surrounding text is accented, and the text starts with `⟦` and ends with `⟧`. The slot content (`<b>docs</b>`) stays untouched.
- `what it leaves alone` tests:
  - Under `en`, `generic.search` is still `Search`.
  - A component using `useI18n({ useScope: 'local' })` renders its own `Hello` unchanged.
- `who can pick it` test: `loadedLanguages` contains `PSEUDO_LOCALE`, but `supportedLanguages` does not.

## Relationships
The graph lists no neighbors, so there are no tracked dependency-graph interactions. The file imports `changeLanguage`, `i18n`, `loadedLanguages` and `supportedLanguages` from `@/i18n`. It imports `PSEUDO_LOCALE` and `installPseudoLocale` from `@/i18n/pseudo.ts`, the module under test. It uses `pseudoLocalizeString` from the `pseudo-localization` package to build expected values. It uses `@vue/test-utils` and `vue-i18n`'s `useI18n` for the component tests.

## Notes
- The tests mutate app-wide state: the `loadedLanguages` array and the post-translation handler on `i18n.global`. `afterEach` restores both so other specs are unaffected.
- Expected values are built from the finished English text, not the raw template. So the hook must run after placeholder, link and plural resolution, and a message gets exactly one bracket pair.
- Local-scope components are not pseudo-localized, even when they define an `en-XA` message.
