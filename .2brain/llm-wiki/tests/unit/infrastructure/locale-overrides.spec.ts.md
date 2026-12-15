---
source: tests/unit/infrastructure/locale-overrides.spec.ts
source_sha256: 5d9630555f9424dd55e50ffc31f34b3793f56cab23c3d3b148885990f93507b4
context_sha256: b5f420f09d02d16a91ef667cd82b2b47107db8ad216d49fb841f0d65908ecf36
generated_at: 2026-12-14T14:48:17.209493+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/locale-overrides.spec.ts

## Purpose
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
