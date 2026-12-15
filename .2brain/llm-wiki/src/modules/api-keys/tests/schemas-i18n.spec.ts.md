---
source: src/modules/api-keys/tests/schemas-i18n.spec.ts
source_sha256: 70d706469449d8f8f4aa2034f43a618ad2bee33e37c87a0dec098701b25af3cd
context_sha256: 5ec9ccb829ac6a777ad61232e80b6efccf77bf106c1c726af04c613a008fd7b9
generated_at: 2026-12-14T10:45:51.911520+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/schemas-i18n.spec.ts

## Purpose
Verifies that the api-keys module's Zod validation messages follow the active locale. It checks that `apiKeyCreateSchema` and the module's English and Italian locale dictionaries agree. The general mechanism, a thunked message that re-resolves at parse time, is proven elsewhere in `tests/cross-cutting/schemas-i18n.spec.ts` with an invented schema. This file lives with the domain and covers the real schema. It uses the real vue-i18n instance, not a mocked `t`, because a mock would still pass when a message was frozen in the wrong language.

## Key elements
- `setLocale(locale)`: calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesOf(schema, value)`: runs `safeParse` and returns the list of issue messages in the current locale, or `[]` if there are no errors.
- `describe('api-keys schema messages')` with these cases:
  - Required name message in English, then Italian, from the same schema object.
  - Too-long name (201 characters).
  - Permissions required (empty array, checked in Italian).
  - Missing expiry.
  - Past expiry (an ISO date 60 seconds ago).
  - An empty object `{}` yields exactly the three required messages, in the order `name-required`, `permissions-required`, `expires-at-required`. This shows the parser's own default wording never leaks through.
- Lifecycle: `beforeAll` calls `wireModulesIntoCore()` and sets `en`. `afterEach` resets the locale to `en`.

## Relationships
- `src/modules/api-keys/schemas.ts`: provides `apiKeyCreateSchema`, the schema under test.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, called in `beforeAll` so the modules are wired into core before the real i18n instance is used.

## Notes
- Expected strings are read from the `api-keys-form` keys of the module's locale JSON files, not hard-coded, so the tests check agreement between schema and dictionaries rather than specific wording.
- The English and Italian assertions in the tests use `expect.arrayContaining`, so extra issues are tolerated. The untouched-form test uses an exact `toEqual` on the array.
- The `afterEach` reset to `en` keeps tests independent, since the Italian cases change the shared global locale.
