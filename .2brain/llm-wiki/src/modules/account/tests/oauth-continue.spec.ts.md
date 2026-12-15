---
source: src/modules/account/tests/oauth-continue.spec.ts
source_sha256: 8f09da83b10f6d74d147b602e1691c2e64265fee61444ef787bd57c9ebe37869
context_sha256: 5983de0a0ea1ab194ca20654fadee3a232e80adb576e52bdb280f984f983508f
generated_at: 2026-12-14T10:24:37.494758+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/oauth-continue.spec.ts

## Purpose
Vitest suite verifying that `Login.vue` and `Signup.vue` forward the page's own `?continue=` query onto each OAuth button's `href`. It goes through the real `oauthStartUrl` (whose own `?continue=` encoding is pinned in `oauth.spec.ts`) and a real provider list sourced from a mocked `GET /config`, so the `google` button actually renders.

## Key elements
- `RESPONSES`: canned responses keyed by `METHOD /url`. It holds only `GET /config`, built with `configAnswer({ oauthProviders: ['google'] })`.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a mock that looks up `RESPONSES` and returns the result through `parseOrvalFixture(method, url, response)`.
- `currentQuery`: mutable variable that the mocked `vue-router` `useRoute()` returns as `query`. Each test sets it.
- `vi.mock('vue-router')`: stubs `RouterLink`, `useRoute` (`fullPath: '/'`, empty `params`, `query: currentQuery`) and `useRouter` (`push`, `replace`, `hasRoute`).
- `mountView(View)`: mounts the view with `createPinia()`, `vuetify` and `i18n`, then awaits `flushPromises()` so the on-mount provider fetch completes. It resolves to the wrapper.
- `beforeEach`: calls `resetConfig()`, clears `currentQuery`, clears the `orvalMutator` mock, sets `instance.defaults.baseURL = ''`, and loads and sets the `en` locale.
- `describe.each` over `Login` and `Signup`, reading `[data-test=oauth-google]`'s `href`. The cases are:
  - `/cart` becomes `/account/oauth/google?continue=%2Fcart&locale=en`.
  - The active locale is carried as `?locale=` (`it` is tested), so a login with no continue target keeps it.
  - No `continue` gives `?locale=en` only.
  - `//evil.example` (protocol-relative, an open-redirect attempt) is dropped.
  - A repeated param (an array) is dropped.

## Relationships
- `src/modules/account/views/Login.vue` and `src/modules/account/views/Signup.vue` are the components under test. Both fetch the provider list on mount and render the OAuth button.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the tests run.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` shapes the mocked HTTP responses.
- `tests/support/unit/config-answer.ts`: `configAnswer` builds the `/config` payload with the OAuth provider list.

## Notes
- `?continue=` is only expected for a same-origin, single string value. Protocol-relative and array values must be omitted.
- `?locale=` is always appended in the expected URLs, after `continue` when both are present.
- Only the transport and the router are mocked. `oauthStartUrl` and the provider list pipeline run for real.
