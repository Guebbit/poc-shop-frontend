---
source: tests/unit/i18n/language-label.spec.ts
source_sha256: aee03bebddf801056f31f5eb7b859f334fa264a23cd8eecffd500e02ced860a8
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:17:29.910220+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/i18n/language-label.spec.ts

## Purpose
Vitest unit tests for `languageLabel`, which produces the display label for a language in the switcher. It guards against a regression where a language added by the API at runtime, with no `generic.<code>` translation in this build, was rendered as the raw dictionary key.

## Key elements
- `describe('languageLabel')`: the single suite, with five cases covering the fallback chain in order:
  1. **Own translation:** if `te` reports `generic.<code>` exists, the result of `t` is used (`'italiano'`).
  2. **Manifest native name:** if there is no translation, the `localeNativeNames[code]` value is used (`'Español'`).
  3. **`Intl.DisplayNames`:** if neither exists, the label comes from `Intl.DisplayNames` and must not be the raw key `generic.es`.
  4. **Viewing language:** the `Intl.DisplayNames` lookup uses the current viewing language (second argument, `'it'`), not the language being labelled.
  5. **Bare code:** if nothing resolves (`'made-up-code'`, `t` returns `''`), the code itself is returned.
- `afterEach`: deletes `localeNativeNames.es` so the mutation from the native-name test doesn't leak into later tests.

## Relationships
This file has no graph neighbors. It imports `languageLabel` (the unit under test) and `localeNativeNames`, which it mutates directly to simulate a manifest entry. It calls `languageLabel(code, currentLang, { te, t })` with stubbed `te` and `t`, so no real vue-i18n instance is needed.

## Notes
- The tests depend on the runtime's `Intl.DisplayNames` data and compare against it directly rather than hard-coding strings.
- The `es` entry in `localeNativeNames` must stay absent by default for the `Intl.DisplayNames` test to exercise that branch. The `afterEach` cleanup preserves this.
