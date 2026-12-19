---
source: src/modules/webhooks/tests/schemas-i18n.spec.ts
source_sha256: e06fd3d8eb269f97ab50bd70769b9c00e52a2b90fc8b383aca8a46f6cfc48326
context_sha256: b451354c5a1de9ba084921926b311a137d632890d4d14f70a6d29ba75cded16d
generated_at: 2026-12-19T11:54:57.059390+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/schemas-i18n.spec.ts

## Purpose
Vitest spec checking that the webhooks module's Zod schema (`webhookCreateSchema`) and its locale dictionaries (the module's English and Italian JSON locale files) agree: validation messages must follow the active locale at parse time. The general mechanism (thunked Zod messages re-resolving per parse) is proven elsewhere in `tests/cross-cutting/schemas-i18n.spec.ts`. This file covers only this module's schema and keys, so it lives with the domain. It uses the real vue-i18n instance, not a mocked `t`.

## Key elements
- `setLocale(locale)`: calls `loadLocale` from `@/i18n`, then awaits `nextTick()` so reactivity settles.
- `messagesOf(schema, value)`: runs `safeParse` and returns the issue messages, or `[]` if there is no error.
- `beforeAll`: calls `wireModulesIntoCore()` and sets the locale to `en`.
- `afterEach`: resets the locale to `en`.
- Test cases:
  - A bad URL (`'not-a-url'`) gives the `webhooks-form.url-invalid` message in English. After switching to Italian, the same schema object gives the Italian message.
  - `http://example.com` gives `webhooks-form.url-must-be-https`.
  - An empty `eventTypes` array in Italian gives `webhooks-form.event-types-required`.
  - Omitting `eventTypes` yields exactly `[event-types-required]` in English, not the parser's own wording.

## Relationships
- `src/modules/webhooks/schemas.ts`: provides `webhookCreateSchema`, the schema under test.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which wires the modules into the core i18n instance for the test run.

## Notes
- The expected strings are imported from the module's locale JSON files, so the tests compare against the dictionaries rather than hardcoded text.
- Most assertions use `expect.arrayContaining`. The last test requires an exact single-message array.
- The first test reuses one schema object across locales, which shows that messages are not frozen at schema construction.
- Because `afterEach` resets to `en`, tests that switch to Italian don't leak into later ones.
