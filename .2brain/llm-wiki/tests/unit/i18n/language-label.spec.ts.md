---
source: tests/unit/i18n/language-label.spec.ts
generated_at: 2026-12-14T14:42:32.757336+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/i18n/language-label.spec.ts

## Purpose
Vitest unit tests for `languageLabel`, which produces the display label for a language in the switcher. It guards against a regression where a language added by the API at runtime, with no `generic.<code>` translation in this build, was rendered as the raw dictionary key.

## Key elements
- `describe('languageLabel')`: the single suite, with five cases covering the fallback chain:
  1. Uses the app's own translation (`t`) when `te` reports the `generic.<code>` key exists.
  2. Otherwise uses the manifest's native name from `localeNativeNames`.
  3. Otherwise uses `Intl.DisplayNames` for the language.
  4. `Intl.DisplayNames` is built for the *current viewing language* (the second argument), not the language being labelled.
  5. If nothing resolves, returns the bare code (e.g. `'made-up-code'`).
- `afterEach` hook: deletes `localeNativeNames.es` so the mutation in the manifest-fallback test doesn't leak into later tests.

## Relationships
- This file has no graph neighbors; it is a standalone spec.
- It imports `languageLabel` (the unit under test, from `@/i18n/language-label.ts`) and `localeNativeNames` (from `@/i18n`), which the tests mutate directly to simulate a manifest entry.
- The `te` and `t` arguments are stubbed inline as a translation-exists check and a translator, so no real i18n instance is used.

## Notes
- The call signature is `languageLabel(code, viewingLang, { te, t })`.
- The `Intl.DisplayNames` expectations are computed at runtime rather than hardcoded, so the tests don't depend on specific localized strings.
- The `es` entry in `localeNativeNames` is assumed absent by default. The "Intl.DisplayNames" test relies on this after `afterEach` cleanup.
