---
source: src/modules/webhooks/tests/schemas-i18n.spec.ts
<<<<<<< HEAD
source_sha256: e06fd3d8eb269f97ab50bd70769b9c00e52a2b90fc8b383aca8a46f6cfc48326
context_sha256: b451354c5a1de9ba084921926b311a137d632890d4d14f70a6d29ba75cded16d
generated_at: 2026-12-14T13:16:44.767187+00:00
=======
generated_at: 2026-12-19T06:23:40.944349+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/schemas-i18n.spec.ts

## Purpose
<<<<<<< HEAD
Vitest spec showing that the webhooks module's validation messages follow the active locale. It checks that `webhookCreateSchema` and the module's English and Italian locale dictionaries agree. The general mechanism (a thunked Zod message re-resolving at parse time) is tested elsewhere, in `tests/cross-cutting/schemas-i18n.spec.ts`. This file covers the domain-specific wiring. It runs against the real vue-i18n instance, not a mocked `t`. A mock would still pass if the message were frozen in the wrong language.

## Key elements
- `setLocale(locale)`: calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesOf(schema, value)`: runs `safeParse` and returns the issue messages in the active locale, or `[]` if there are no errors.
- `beforeAll`: calls `wireModulesIntoCore()` and sets the locale to `en`.
- `afterEach`: resets the locale to `en`.
- Test cases:
  - An invalid URL gives the `webhooks-form.url-invalid` message in English. After switching to Italian, the same schema object gives the Italian message.
  - `http://example.com` gives `url-must-be-https`.
  - Empty `eventTypes` under the `it` locale gives the Italian `event-types-required` message.
  - Omitted `eventTypes` yields exactly `[event-types-required]`, not the parser's own default wording.

## Relationships
- `src/modules/webhooks/schemas.ts`: provides `webhookCreateSchema`, the schema under test.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which wires the modules into the core before the tests run. This makes the module's locale messages available to the real i18n instance.

## Notes
- Expected values come from the module's English and Italian locale JSON files, imported by the spec. The tests therefore check that the schema's keys exist and resolve, not specific wording.
- The `afterEach` reset to `en` keeps the Italian test from leaking its locale into later tests.
=======
Domain-level test proving that the webhooks module's Zod schema and its locale dictionaries agree: validation messages follow the active locale. The general mechanism (thunked Zod messages re-resolving at parse time) is tested once elsewhere in `tests/cross-cutting/schemas-i18n.spec.ts` with an invented schema. This file checks the real webhooks schema and its `en`/`it` JSON files. It runs against the real vue-i18n instance, not a mock, because a mocked `t` would still pass if a message were frozen in the wrong language.

## Key elements
- `setLocale(locale)` — calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesOf(schema, value)` — runs `safeParse` and returns the issue messages, or `[]` if there is no error.
- `beforeAll` — calls `wireModulesIntoCore()` and sets the locale to `en`.
- `afterEach` — resets the locale to `en`.
- Test cases, all against `webhookCreateSchema`:
  - An invalid URL yields `webhooks-form.url-invalid` in English. After switching to `it`, the same schema object yields the Italian text.
  - An `http://` URL yields `webhooks-form.url-must-be-https`.
  - Empty `eventTypes` under the `it` locale yields the Italian `webhooks-form.event-types-required`.
  - Omitted `eventTypes` yields exactly `[event-types-required]` in English. This confirms the parser's own default wording is never used.

## Relationships
- `src/modules/webhooks/schemas.ts` — provides `webhookCreateSchema`, the schema under test.
- `tests/support/unit/wire-modules.ts` — `wireModulesIntoCore()` wires the modules into core before the tests run, so the module's locale messages are available to the real i18n instance.

## Notes
- Expected strings are read from the module's `en.json` and `it.json` locale files rather than hardcoded, so assertions track the dictionaries.
- Most assertions use `expect.arrayContaining`, so other issues may be present. The omitted-`eventTypes` test uses an exact `toEqual` match.
- `afterEach` resets the locale to `en`, so the Italian tests don't leak into later ones.
>>>>>>> core
