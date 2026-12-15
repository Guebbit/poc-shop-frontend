---
source: src/modules/account/tests/login-view-i18n.spec.ts
source_sha256: b020c087dde4cc1def99f1efb78df328202358e8e665074916fa4794a5558530
context_sha256: 437815e3bc2a214980bf7f0babb234f1ac1ac806dc48668f3b06abcff27c5696
generated_at: 2026-12-14T10:23:57.333546+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/login-view-i18n.spec.ts

## Purpose
A Vitest spec that checks the `Login` view is wired to `usersSchema` and vue-i18n's `revalidateOn`. It mounts the real view and parses with the real schema. It then reads the rendered `v-text-field` error text in English and Italian. Neither the schema nor vue-i18n is mocked. The aim is to catch a view that forgets `revalidateOn: locale`, which only shows up when the user switches language mid-form.

## Key elements
- `wireModulesIntoCore()`: called at module top level so module locale keys are loaded into the i18n instance. Without it, assertions would compare raw keys against translations.
- `emailInvalidMessage()`: parses `{ email: 'nope', username: 'ada' }` with `usersSchema` and returns the issue message for the `email` path in the active locale. It asserts the message does not contain `users-form.`, which guards against dictionaries that never loaded.
- `vi.mock('vue-router', ...)`: stubs `RouterLink`, `useRoute` and `useRouter`.
- `vi.mock('@api', ...)`: keeps the real module but makes `getConfig` reject with `offline`. This stops the OAuth block's `GET /config` on mount from reaching the network, so the block falls back to offering nothing.
- `mountLogin()`: mounts `Login` with `createPinia()`, `vuetify` and `i18n`.
- `errorTexts(wrapper)`: collects the text of every `.v-messages__message` node.
- Test `re-translates a displayed validation error`:
  - Types an invalid email and submits the form.
  - Expects the English literal "Check your email address for typos or a missing domain" on screen.
  - Switches to `it` with `loadLocale('it')`.
  - Expects the Italian message to be shown and the English one to be gone.
- Test `does not put errors on a pristine form just because the language changed`: switches locale on an untouched form and expects no error messages.
- `beforeEach` and `afterEach` both reset the locale to `en`.

## Relationships
- `src/modules/account/views/Login.vue`: the component under test, mounted in every case.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which loads the modules' locale dictionaries into the i18n instance before the tests run.
- The spec also imports `i18n` and `loadLocale` from `@/i18n`, `vuetify` from `@/ui/vuetify`, and `usersSchema` from the `@/modules/users` barrel.

## Notes
- The expected text comes from parsing with `usersSchema` through the `@/modules/users` barrel, not from reading users' locale JSON. A comment says lint rejects direct access to a sibling module's dictionary.
- The English and Italian strings are also asserted as literals. If the `users-form.email-invalid` entry in the users module's English dictionary drifts, the test fails.
- The Italian case checks both that the Italian message is present and that the English one is absent. Checking only the first would pass on a field that renders both.
- The tests chain promises (`.then`) instead of using `async`/`await`.
