---
source: src/modules/account/tests/oauth-buttons.spec.ts
source_sha256: df5e75d65c9a6bd5e00afbca6bf8b7d9c83a709eaddf8c6a2d1ec6e80e40d822
context_sha256: 29ca290eed2344e3eb447962b215049defd10365bbd9559333b3f7e3b0be3b30
generated_at: 2026-12-14T10:24:08.391431+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/oauth-buttons.spec.ts

## Purpose
Vitest spec for the `OAuthButtons` component's sign-in-wrap notice. A first sign-in with a provider creates the account, so the terms and privacy links must be shown beside the provider buttons. With providers enabled the notice and both links render. With none, nothing renders.

## Key elements
- `providers` — module-level `string[]` that each test sets. It controls which OAuth providers the mocked `GET /config` returns.
- `vi.mock('@/infrastructure/http')` — replaces `orvalMutator` with a mock that resolves `parseOrvalFixture(method, url, configAnswer({ oauthProviders: providers }))`.
- `vi.mock('vue-router')` — stubs `RouterLink` as a plain `<a><slot /></a>`. It also stubs `useRoute` and `useRouter` (`push`, `replace`, `hasRoute`).
- `mountBlock()` — mounts `OAuthButtons` with Pinia, Vuetify and i18n, then awaits `flushPromises()` so the provider fetch settles.
- `beforeEach` — calls `resetConfig()`, loads the `en` locale and sets `i18n.global.locale` to `'en'`.
- Tests:
  - With `['google']`, `[data-test=oauth-terms-notice]` exists, its text contains "agree to the" and "have read the", and it holds exactly 2 `<a>` links.
  - With `[]`, neither the notice nor `[data-test=oauth-google]` exists.

## Relationships
- `src/modules/account/components/OAuthButtons.vue` — the component under test.
- `tests/support/unit/wire-modules.ts` — `wireModulesIntoCore()` is called at module load, before the mocks and tests.
- `tests/support/unit/orval-fixture-schema.ts` — `parseOrvalFixture` parses the mocked HTTP response by method and URL.
- `tests/support/unit/config-answer.ts` — `configAnswer({ oauthProviders })` builds the fake config payload.

## Notes
- Because `providers` is mutable module state read inside the mock, each test must set it before mounting.
- `resetConfig()` in `beforeEach` clears the config cache, so each test refetches the providers.
- Assertions rely on English copy and `data-test` attributes, so the tests depend on the `en` locale text.
- Tests return promises rather than using `async`/`await`.
