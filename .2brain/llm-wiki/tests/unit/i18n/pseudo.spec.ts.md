---
source: tests/unit/i18n/pseudo.spec.ts
generated_at: 2026-12-14T14:42:57.055491+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/i18n/pseudo.spec.ts

## Purpose
Vitest suite for the `en-XA` pseudo-locale, run against the app's real vue-i18n instance. It checks what the pseudo-localization hook does to plain, `{named}`, plural, `@:link` and `<i18n-t>` messages, what it leaves untouched, and that the locale never becomes a user-selectable language.

## Key elements
- `ENGLISH` — small fixture dictionary covering each message shape: `greet` (named), `apples` (plural), `seeGreet` (`@:greet` link), `rich` (for `<i18n-t>` with a `{link}` slot), `plain`.
- `beforeEach` — saves a copy of `loadedLanguages`, calls `installPseudoLocale(ENGLISH)`, then `changeLanguage(PSEUDO_LOCALE)`.
- `afterEach` — switches back to `en`, restores `loadedLanguages` to its saved contents, and clears the post-translation handler with `i18n.global.setPostTranslationHandler(null)`.
- `pseudo(english)` — helper that computes the expected output: `pseudoLocalizeString` with the `accented` strategy over the whole finished English text, wrapped in a single `⟦ … ⟧` pair.
- `describe('en-XA: t()')` — expects the expected single-pair output for plain, named (`Hello Bob`), plural (`3 apples`) and linked (`See Hello Zed now`) messages. Also expects `te()` to be true for known keys and false for unknown ones.
- `describe('en-XA: <i18n-t>')` — mounts a component using `<i18n-t>` with a `#link` slot. Expects the text to start with `⟦` and end with `⟧`, the surrounding text to be accented, and the slot content (`<b>docs</b>`) to be left as the caller wrote it.
- `describe('en-XA: what it leaves alone')` — under `en`, `generic.search` still returns `Search`. A component with `useScope: 'local'` is not pseudo-localized and renders `Hello`.
- `describe('en-XA: who can pick it')` — `PSEUDO_LOCALE` is in `loadedLanguages` but not in `supportedLanguages`.

## Relationships
The dependency graph lists no neighbors for this file. It imports `PSEUDO_LOCALE` and `installPseudoLocale` from `@/i18n/pseudo.ts` (the code under test) and `changeLanguage`, `i18n`, `loadedLanguages` and `supportedLanguages` from `@/i18n`, whose shared instance it reads and mutates. It also uses `pseudoLocalizeString` from the `pseudo-localization` package to build expected values, plus `mount` from `@vue/test-utils` and `useI18n` from `vue-i18n` for the component cases.

## Notes
- The tests mutate global i18n state, so `afterEach` restores both the language and `loadedLanguages` to keep other suites isolated.
- Expectations assert exactly one bracket pair around fully resolved text (placeholders filled, link and plural resolved), not per fragment.
