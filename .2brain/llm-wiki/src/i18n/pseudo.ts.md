---
source: src/i18n/pseudo.ts
source_sha256: 40b6a54e8842381729a6e6008dd6ae6d751d536e72a0a75894e14f8116565f57
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:55:49.270840+00:00
model: claude-code:claude-sonnet-5-5
---

# src/i18n/pseudo.ts

## Purpose
Defines the pseudo-locale `en-XA`, a development and QA aid that makes English output visibly non-English. Text gets accented, lengthened characters (the `accented` strategy of `pseudo-localization`) and each message is wrapped in `⟦ ⟧`. A clipped message loses its closing bracket, which exposes truncation. A string with no opening bracket was never translated, which exposes a hardcoded string. It works on the output side through vue-i18n's post-translation hook, so no message syntax is parsed.

## Key elements
- `PSEUDO_LOCALE` (`'en-XA'`): the locale tag, a private-use region that both the browser and the API accept.
- `installPseudoLocale(english)`: the only function the file exports. It registers `en-XA` through `updateLocale` using a copy of the English dictionary, then calls `i18n.global.setPostTranslationHandler(pseudoLocalize)`. It returns a promise.
- `pseudoLocalize` (internal): the hook. If the active locale is not `en-XA`, it returns its input unchanged. For a string, it returns the accented text wrapped in `⟦…⟧`. For an array of rendered VNodes from `<i18n-t>`, it accents the text nodes and adds a bracket text node at the start and another at the end.
- `isRendered` (internal): a type guard that accepts only arrays whose elements are all VNodes or arrays. Anything else passes through untouched.
- `accentNode` (internal): accents a VNode only when it is a `Text` node with string children. Other nodes, such as slot output, are left as they are.
- `OPEN` and `CLOSE` (internal): the `⟦` and `⟧` brackets.
- `PostTranslationHandler` and `Translated` (internal types): derived from the `i18n.global` instance type.

## Relationships
- The dependency graph lists no neighbors for this file.
- Imports `i18n`, `updateLocale` and `TranslationDictionaries` from `@/i18n`. It uses `updateLocale` to register the locale and installs the hook on the global composer.
- Uses `pseudo-localization` (`pseudoLocalizeString`) for the accenting and `vue` (`Text`, `createTextVNode`, `isVNode`) to build and inspect nodes.
- The caller is not visible in the file. The comments say the caller loads this module under a build-time flag and runs `installPseudoLocale` once before the first navigation.

## Notes
- It is never meant to ship in a production bundle. It is also deliberately left out of `supportedLanguages`, because the backend accepts the tag and a switcher listing it would let a tester save `en-XA` to their account.
- Registration must happen before the first navigation. The router guard sends an unregistered tag to the default language.
- The English dictionary is passed in as a copy rather than as a reference to the running `en`. `te()` only checks the active locale, and five call sites branch on it.
- Text that is not bracketed or accented:
  - Vuetify's own strings.
  - Finished text sent by the backend (`detail`, error `message`).
  - Components using a local-scope composer (`useScope: 'local'`), which never see the global hook.
  - `@:` linked messages, which come out wrapped in a single pair of brackets belonging to the host message.
- `{named}` values, `|` plurals and `@:` links are already resolved when the hook runs, so the accenting applies to the final text.
