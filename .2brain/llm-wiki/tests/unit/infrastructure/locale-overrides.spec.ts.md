---
source: tests/unit/infrastructure/locale-overrides.spec.ts
source_sha256: 5d9630555f9424dd55e50ffc31f34b3793f56cab23c3d3b148885990f93507b4
context_sha256: b5f420f09d02d16a91ef667cd82b2b47107db8ad216d49fb841f0d65908ecf36
generated_at: 2026-12-19T12:21:14.402551+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/locale-overrides.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/locale-overrides.ts`, the runtime locale discovery and override tier. The tests defend two properties. First, none of this may be load-bearing: the bundled `src/locales/*.json` is the floor, so every function resolves, never rejects, and the app works if all of them return nothing. Second, overrides win per key and the merge is deep, so one edited string can't delete its siblings. The file is tagged `// requires-module: locales`.

## Key elements
- **`getLocalesMock` / `getLocaleMessagesMock`**: untyped `vi.fn()` stubs for the locale-list and locale-messages API calls. They are untyped on purpose, so tests can return partial fixture shapes.
- **Dynamic imports**: `fetchRemoteLocales`, `fetchLocaleOverrides`, `mergeRemoteLocales`, `isDraftLanguage`, `withLocaleOverrides`, `refreshRunningLocale` and `registerLocaleOverrides` come from `src/infrastructure/locale-overrides.ts`. `i18n` and `supportedLanguages` come from `@/i18n`, and `logger` comes from `src/infrastructure/utils/logger.ts`. All are loaded with top-level `await import`.
- **`capability(tag, apps, {active, source})`**: builds a `GET /locales` capability row. Defaults are `apps = ['demo-be','demo-fe']`, `active = true`, `source = 'both'`.
- **`manifest(withDraft)`**: builds a `ListLocalesResponse` through `contractResponse`. It always includes `en`, and includes the draft language `es` only when `withDraft` is true.
- **`registerFakeSource()`**: calls `registerLocaleOverrides` with a fake source that forwards to the mocks. `listLocales` passes `{timeout}`. `getLocaleMessages` passes `(locale, {app})` and unwraps `.messages`.
- **`answeredWith(status)`**: builds the `{status, errors: []}` rejection shape used to simulate API HTTP errors.
- **`beforeEach` / `afterEach`**: `beforeEach` clears the mocks, spies on `logger.warn` (stored in `warned`), registers the fake source and snapshots `supportedLanguages`. Defaults are `en`+`it` from the locales call and `{greeting: 'Ciao'}` from the messages call. `afterEach` restores `supportedLanguages`.
- **`describe('fetchRemoteLocales')`**:
  - Returns the tags the API reports.
  - Keeps a language that offers the frontend app only, the API app only, or both.
  - Drops a deployed language that is switched off (`active: false`, `source: 'static'`).
  - Keeps a switched-off language that has `source: 'both'`, which a staff member can preview.
  - Drops a language with an empty `apps` list. This fixture is deliberately off-contract and skips the schema.
  - Returns `[]` and warns once when the API is unreachable.
  - Warns again on every call during a persistent outage.
  - Stays silent on a 404.
  - Passes a timeout of at most 2000 ms.
  - Returns `[]` when the endpoint resolves `undefined`.
- **`describe('with no registered source')`**: registers `undefined`. `fetchRemoteLocales` then returns `[]`, `fetchLocaleOverrides` returns `{}`, and neither calls the API.
- **`describe('fetchLocaleOverrides')`**: covers a successful fetch, which is called with `('it', {app: 'demo-fe'})`. A failure returns `{}` and warns with the tag and the error. A 404 returns `{}` quietly. Further cases are cut off in the provided content.

## Relationships
- **`tests/support/unit/orval-fixture-schema.ts`**: supplies `contractResponse`. The tests use it to build `ListLocalesResponse` and `GetLocaleMessagesResponse` fixtures that are checked against the generated `@api/schemas` Zod schemas. The off-contract `apps: []` case bypasses it on purpose.
- **`@api/schemas`**: provides the response schemas the fixtures are validated against.
- **`@/i18n`**: the shared `i18n` instance and the `supportedLanguages` list. The list is mutated by the code under test, so the tests snapshot and restore it.

## Notes
- The API is faked at the network boundary through `registerLocaleOverrides`. Everything else is real.
- The 404 case is treated as a supported configuration, because these boilerplates can be recombined with an API that lacks the endpoint. It resolves empty without a warning. Other failures resolve empty and log through `logger.warn`.
- The locales fetch blocks boot (`main.ts` awaits it), so its timeout must stay short.
- `fetchLocaleOverrides` requests the dictionary for the named app `demo-fe` only.
