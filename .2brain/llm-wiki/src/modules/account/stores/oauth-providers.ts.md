---
source: src/modules/account/stores/oauth-providers.ts
source_sha256: 14dd07e718be2f3db91c528a7575d20d3535245d5ed2afdcecc54dea9ffbe56d
context_sha256: ceb1b0ab52df55f0c3fc960235a1e8a8f79a2eaa3523e6f71adba3423dec04f8
generated_at: 2026-12-19T11:10:31.074030+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/oauth-providers.ts

## Purpose
Pinia store (Composition API) holding the list of enabled OAuth providers for this deployment, plus pure helpers for rendering provider buttons and building the backend's OAuth start-login URL. The list is a deployment fact rather than per-visitor state, so it is fetched once and reused instead of refetched on every mount.

## Key elements
- `OAUTH_CALLBACK_ERRORS`: the closed set of `?error=` codes the backend's OAuth callback redirects with. It is read from the API contract (`REDIRECT_QUERY_ENUMS.completeOAuthLogin.error`) so views don't import the contract tables.
- `providerLabel(provider)`: returns a display name. It uses an override from the internal `PROVIDER_LABELS` map (currently only `github` → `GitHub`) and otherwise capitalizes the registry key.
- `oauthStartUrl(provider, { continueTo?, locale? })`: builds `<axios baseURL>/account/oauth/<provider>` with optional `continue` and `locale` query params. Empty values are dropped. The params object is checked with `satisfies StartOAuthLoginParams`, so a param rename breaks the build.
- `useAccountOAuthProvidersStore` (store id `account-oauth-providers`):
  - `providers`: a `ref<string[]>`, empty until loaded.
  - `loading`: the flag from `useStructureRestApi`.
  - `fetchProviders()`: loads the list once. If already loaded, it resolves with the cached list. Otherwise it reads `loadConfig()` and stores `config.oauthProviders`.

## Relationships
- Consumers in this module are `OAuthButtons.vue`, `ProfileConnectedAccounts.vue` and `OAuthCallback.vue`. The exact imports in each neighbor aren't visible in this file.
- `src/modules/account/index.ts` is a neighbor in the dependency graph. `src/modules/account/tests/oauth.spec.ts` is the neighbor that most likely covers these exports. Neither relationship is visible from this file's content.
- External dependencies: `loadConfig` supplies the provider list, and the axios `instance` supplies `baseURL`. `queryClient` and `useStructureRestApi` (`@guebbit/vue-toolkit`) back the REST slice. `StartOAuthLoginParams` and `REDIRECT_QUERY_ENUMS` come from the generated API contract.

## Notes
- `oauthStartUrl` builds a plain URL on purpose and does not call `startOAuthLogin`. The login needs a real top-level browser navigation to the provider's consent screen and back with cookies set, which neither a `RouterLink` nor an axios call can do.
- The URL prefix comes from `instance.defaults.baseURL`, not `import.meta.env`. This follows the e2e shard runner's runtime `__APP_CONFIG` override.
- `continueTo` is meant to be a same-origin path. The doc comment points to `isSameOriginPath` as the check, but this file doesn't apply it.
- `fetchProviders` swallows errors and doesn't show a toast. A failure, or a falsy config, leaves `loaded` false so the next mount retries. In that case it resolves with the current (possibly empty) `providers`.
- An empty list means no buttons render, which is the intended degraded state.
