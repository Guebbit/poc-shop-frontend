---
source: tests/unit/infrastructure/locale-overrides.spec.ts
source_sha256: 5d9630555f9424dd55e50ffc31f34b3793f56cab23c3d3b148885990f93507b4
context_sha256: b5f420f09d02d16a91ef667cd82b2b47107db8ad216d49fb841f0d65908ecf36
<<<<<<< HEAD
generated_at: 2026-12-14T14:48:17.209493+00:00
=======
generated_at: 2026-12-19T06:39:20.865958+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/locale-overrides.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for runtime locale discovery and the override tier in `src/infrastructure/locale-overrides.ts`. The central property is that none of it may be load-bearing: the bundled `src/locales/*.json` is the floor, so every function must resolve (never reject) and the app must work when all of them return nothing. The tests also defend the merge rule that overrides win per key and the merge is deep, so one edited string cannot wipe its siblings.

## Key elements
- **`getLocalesMock` / `getLocaleMessagesMock`**: untyped `vi.fn()` stubs for the capability-list and per-locale messages API calls.
- **Dynamic imports**: `fetchRemoteLocales`, `fetchLocaleOverrides`, `mergeRemoteLocales`, `isDraftLanguage`, `withLocaleOverrides`, `refreshRunningLocale` and `registerLocaleOverrides` are imported after the mocks are set up. Also imported are `i18n`, `supportedLanguages` and the real `logger`.
- **`capability(tag, apps, { active, source })`**: builds a `GET /locales` capability row. `apps` can hold `demo-be` (API answers in the language) and `demo-fe` (a dictionary can be downloaded).
- **`manifest(withDraft)`**: builds a `ListLocalesResponse` with or without a draft language `es`, via `contractResponse`.
- **`registerFakeSource()`**: calls `registerLocaleOverrides` with a fake source whose `listLocales` and `getLocaleMessages` answer from the mocks. This is the network boundary; everything else is real.
- **`answeredWith(status)`**: builds a rejection shaped `{ status, errors: [] }`.
- **`beforeEach` / `afterEach`**: reset mocks, spy on `logger.warn` (stored in `warned`), register the fake source, and seed default `en` and `it` responses. `supportedLanguages` is snapshotted and restored, since it is shared app-wide state.
- **`describe('fetchRemoteLocales')`** covers:
  - It returns the reported tags.
  - It keeps languages that are downloadable-only, answerable-only or both.
  - It drops a deployed language that is switched off (`active: false`, `source: 'static'`), but keeps one a staff member can preview (`source: 'both'`).
  - It drops rows with an empty `apps` array. That fixture is deliberately off-contract and skips the schema.
  - It returns `[]` and warns when the API is unreachable. It warns on every call, so an outage stays visible.
  - It stays silent on a 404 (an older API without the route).
  - It passes a timeout of 2000ms or less, because the read blocks boot.
  - It returns `[]` when the API returns `undefined`.
- **`describe('with no registered source')`**: after `registerLocaleOverrides(undefined)`, `fetchRemoteLocales` returns `[]` and `fetchLocaleOverrides` returns `{}`, and neither calls the API.
- **`describe('fetchLocaleOverrides')`**: returns the edited messages and requests them for app `demo-fe` only. On failure it resolves `{}` and warns with the locale and the error. On a 404 it stays quiet. The visible content ends partway through this block.

## Relationships
- Imports `contractResponse` from `tests/support/unit/orval-fixture-schema.ts` and uses it with the generated schemas (`ListLocalesResponse`, `GetLocaleMessagesResponse` from `@api/schemas`) to build contract-valid fixtures.

## Notes
- The first line, `// requires-module: locales`, marks the suite as depending on the `locales` module.
- Fixtures go through `contractResponse` so they stay valid against the API schema. The exception is the empty-`apps` case, which is raw on purpose.
- Mock return values are intentionally loosely typed, with lint disables where needed.
- The `afterEach` restore of `supportedLanguages` matters because that list is module state shared with the app.
=======
Vitest unit tests for `src/infrastructure/locale-overrides.ts`, the runtime locale discovery and override tier. The tests defend two properties. First, none of this may be load-bearing: the bundled `src/locales/*.json` is the floor, so every function must resolve (never reject) and the app must work when all of them return nothing. Second, overrides win per key and the merge is deep, so one edited string can't wipe its siblings. The file is tagged `// requires-module: locales`.

## Key elements
- **`getLocalesMock` / `getLocaleMessagesMock`**: untyped `vi.fn()` stubs for the network boundary: the locale list call and the per-locale messages call.
- **Dynamic imports** (after the mocks are set up): `fetchRemoteLocales`, `fetchLocaleOverrides`, `mergeRemoteLocales`, `isDraftLanguage`, `withLocaleOverrides`, `refreshRunningLocale` and `registerLocaleOverrides` from `src/infrastructure/locale-overrides.ts` (imported via the `@/` alias). It also imports `i18n` and `supportedLanguages` from `@/i18n`, and `logger` from `src/infrastructure/utils/logger.ts` (also via the alias).
- **`capability(tag, apps, {active, source})`**: builds a `GET /locales` capability row. The default `apps` is `['demo-be', 'demo-fe']`, and the default state is `active: true, source: 'both'`.
- **`manifest(withDraft)`**: builds a `ListLocalesResponse` containing `en`, plus the draft language `es` when `withDraft` is true.
- **`registerFakeSource()`**: calls `registerLocaleOverrides` with a fake source. `listLocales(timeoutMs)` forwards to `getLocalesMock({ timeout })`. `getLocaleMessages(locale, app)` forwards to `getLocaleMessagesMock` and unwraps `.messages`.
- **`answeredWith(status)`**: builds the rejection shape `{ status, errors: [] }` for API errors.
- **`beforeEach` / `afterEach`**: `beforeEach` clears the mocks, spies on `logger.warn` (as `warned`), registers the fake source, snapshots `supportedLanguages`, and defaults the mocks to `en`+`it` and `{ greeting: 'Ciao' }`. `afterEach` restores `supportedLanguages` from the snapshot.
- **`describe('fetchRemoteLocales')`** checks that it:
  - returns the reported tags
  - keeps a language that is downloadable-only, answerable-only, or both
  - omits a deployed language the deployment switched off (`active: false`, `source: 'static'`)
  - keeps a switched-off language when `source` is `both`, since staff can preview a draft
  - drops a language with no apps
  - returns `[]` and warns on every failure
  - stays silent on a 404
  - passes a boot-specific timeout of at most 2000 ms
  - returns `[]` when the endpoint is unimplemented (the mock resolves `undefined`)
- **`describe('with no registered source')`**: after `registerLocaleOverrides(undefined)`, `fetchRemoteLocales` returns `[]` and `fetchLocaleOverrides` returns `{}`. Neither calls the API.
- **`describe('fetchLocaleOverrides')`**: checks that it:
  - returns the edited messages and requests them with `app: 'demo-fe'`
  - resolves `{}` and warns (with the locale tag and the error) on failure
  - stays quiet on a 404

The visible portion of the file ends partway through the `fetchLocaleOverrides` tests. The other imported functions (`mergeRemoteLocales`, `isDraftLanguage`, `withLocaleOverrides`, `refreshRunningLocale`) and the `manifest` and `i18n` helpers are imported or defined here, but this excerpt doesn't show them being exercised.

## Relationships
- **`tests/support/unit/orval-fixture-schema.ts`**: supplies `contractResponse`. The tests use it to build `ListLocalesResponse` and `GetLocaleMessagesResponse` fixtures from the generated `@api/schemas`, so the fixtures follow the API contract. One test skips it on purpose and returns an off-contract `apps: []` row.

## Notes
- The mocks stand in for the network boundary only. The real `i18n`, `supportedLanguages` and `logger` are used.
- `supportedLanguages` is shared module state, so the tests snapshot it and restore it after each test.
- Warning behavior is deliberate. A persistent outage warns on every call, while a 404 is treated as "older API with no such route" and stays quiet.
- The test comments explain why the code doesn't reconcile the API and frontend sides of a language. A language with only one of them is a state a person chose, not something to filter out.
>>>>>>> core
