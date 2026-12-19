---
source: src/modules/users/tests/schemas-i18n.spec.ts
source_sha256: cea62bfd0f1a5487ee16015e20f9b33d44bc3ba272c4698b14a44620d9222f04
context_sha256: 6d62990a1bcddee31b3f0e6f36c28c3ed9abc4002e9cf64a5ce9a01044b649e2
generated_at: 2026-12-19T11:53:30.388713+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/schemas-i18n.spec.ts

## Purpose
Domain-level test proving that the users module's Zod schemas and its locale dictionaries agree: validation messages follow the active locale. The general mechanism (thunked Zod messages re-resolving at parse time) is tested once, with an invented schema, in `tests/cross-cutting/schemas-i18n.spec.ts`. This file lives with the domain and checks the real schemas against the module's own English and Italian message dictionaries.

## Key elements
- `setLocale(locale)`: calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesOf(schema, value)`: runs `safeParse` and returns the issue messages in the active locale, or `[]` if there is no error.
- Test `resolves in English, then in Italian, from the same schema object`: parses `usersSchema` with an invalid email and a too-short username. It expects the `users-form.email-invalid` message in English, switches to Italian, then expects the Italian text from the same schema object.
- Test `does the same for the password length bounds`: in Italian, checks that `usersPasswordSchema` yields `password-min` for `'short'` and `password-max` for a 129-character string.
- Lifecycle hooks: `beforeAll` calls `wireModulesIntoCore()` and sets the locale to `en`. `afterEach` resets the locale to `en`.

## Relationships
- `src/modules/users/schemas.ts`: supplies `usersSchema` and `usersPasswordSchema`, the code under test.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore()`, which wires the modules into the core so the real vue-i18n instance has the users messages.

## Notes
- It deliberately uses the real vue-i18n instance with no mocked `t`. A mock would only show that a key was looked up. It would still pass if the message were frozen in the wrong language.
- Expected strings are read from the module's English and Italian locale JSON files, imported directly by the test.
- Assertions use `expect.arrayContaining`, so extra issues do not fail the tests.
- The `afterEach` reset to English keeps tests from leaking locale state into each other.
