---
source: src/modules/tax-rules/tests/schemas-i18n.spec.ts
source_sha256: 004f2a994aa808da992b3530264c77d1599909dfef0688d0ead38a1a77d64b53
context_sha256: 8ee0985fcd2b914dc2237aff305bb72c44f687c99d444bda305e526ef16f2d66
generated_at: 2026-12-19T11:52:04.283793+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/tests/schemas-i18n.spec.ts

## Purpose
Vitest spec checking that the tax-rules form validation messages follow the active locale. The schemas are thunked, so one schema object returns English, then Italian, messages. It runs against the real vue-i18n instance with the modules wired in. A mocked `t` could pass even if a message were frozen in the wrong language. It also pins the rules the three forms add on top of the contract's own bounds.

## Key elements
- `setLocale(locale)` – calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesOf(schema, value)` – runs `safeParse` and returns the issue messages, or `[]` if there is no error.
- `TOMORROW` – the constant `'2999-01-01'`, used as a date that is always in the future.
- `describe('tax-rules form messages')`
  - Parses a `taxRateFormSchema` value with a past `validFrom` in English, then in Italian. It expects the `tax-rules-form.valid-from-past` message from the module's English catalog and then from its Italian catalog.
  - Accepts rates `22`, `7.5`, `7,5` and `0`.
  - Accepts `todayInput()` and a later date for `validFrom`.
  - Refuses the rates `-1`, `100`, `250`, `abc`, an empty string and `7.5.1`.
  - Refuses exemption keys with a capital letter, a space, 65 characters or an empty string. It accepts `export_eu`.
- `describe('the country setting form')` – exercises `countrySettingFormSchema`.
  - Accepts a setting with no stamp.
  - Accepts a full stamp (threshold, amount, Natura codes).
  - Refuses an amount without a threshold, a non-numeric threshold, and a stamp without codes.
  - Refuses an empty `allowedCategories`.
- `describe('percentOf')` – `'7,5'` gives `7.5`.
- `describe('naturaCodesOf')` – `' N4, ,N2.2 ,'` gives `['N4', 'N2.2']`. It trims each code and drops empty entries.

## Relationships
- `../schemas` (`src/modules/tax-rules/schemas.ts`) – the code under test. The spec imports `taxRateFormSchema`, `exemptionReasonFormSchema`, `countrySettingFormSchema`, `percentOf`, `naturaCodesOf` and `todayInput`.
- `tests/support/unit/wire-modules.ts` – supplies `wireModulesIntoCore()`. Each `describe` calls it in `beforeAll` so the module locale messages are registered with the real i18n instance.

## Notes
- The `tax-rules form messages` block resets the locale to `'en'` in `afterEach`, so the Italian test does not leak into later tests.
- The Italian check compares against the module's message catalog entries rather than hard-coded strings.
- The country setting block calls `wireModulesIntoCore()` but does not set a locale.
