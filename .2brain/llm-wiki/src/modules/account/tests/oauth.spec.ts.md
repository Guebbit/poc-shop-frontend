---
source: src/modules/account/tests/oauth.spec.ts
source_sha256: f36810ba8ef6648e590f7f0bc7948a0f241d6cb951b645a2318f58ddc36ae459
context_sha256: 3133f76521bd52693ba1eb305d7eb32b8c4d8c5a816cf625df2c1be3f7efa12d
generated_at: 2026-12-14T10:25:05.634133+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/oauth.spec.ts

## Purpose
Unit tests for the account OAuth provider store (`useAccountOAuthProvidersStore`) and its two pure helpers, `providerLabel` and `oauthStartUrl`. Only the HTTP transport is mocked, and answers are keyed by request, following the same pattern as `sessions.spec.ts`.

## Key elements
- **`responses`**: per-test map of `"METHOD url"` to a response or an `Error`. It is reset in the top-level `beforeEach`, which seeds `GET /config` with `configAnswer({ oauthProviders: ['google', 'github'] })`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock that looks up `responses`. An `Error` value rejects. Any other value is passed through `parseOrvalFixture(method, url, response)` and resolved.
- **`providerLabel` tests**: `github` becomes `GitHub` through an override. Other names are capitalized (`google` becomes `Google`, `fake` becomes `Fake`).
- **`oauthStartUrl` tests**:
  - The URL is `<baseURL>/account/oauth/<provider>`.
  - It falls back to a same-origin path when the HTTP client instance has no base URL.
  - `continueTo` is added as `?continue=` (URL-encoded) and is omitted when undefined.
  - `locale` is added as `?locale=`, placed after `continue` when both are present.
- **`useAccountOAuthProvidersStore` tests**:
  - `fetchProviders` loads the enabled providers and exposes them as `providers`.
  - A second call is a no-op, so `orvalMutator` is called once.
  - A failed request resolves to `[]` and is not cached, so a retry succeeds (two calls in total).

## Relationships
- `src/modules/account/stores/oauth-providers.ts`: the unit under test. It provides `useAccountOAuthProvidersStore`, `oauthStartUrl` and `providerLabel`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the mock and tests.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` is used inside the mocked transport to validate and parse each canned response.
- `tests/support/unit/config-answer.ts`: `configAnswer` builds the `/config` payload, including `oauthProviders`.

## Notes
- The base URL is pinned to `https://api.example.test` in the `oauthStartUrl` tests rather than read from `VITE_API_URL`, because a runner with no `.env` has no value to read. The original is restored in `afterEach`.
- Each test gets a fresh Pinia (`setActivePinia(createPinia())`), and mocks are cleared in `beforeEach`.
- The store tests use promise chains and return the promise instead of using `async`/`await`.
