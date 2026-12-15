---
source: src/modules/account/stores/oauth-providers.ts
generated_at: 2026-12-14T10:16:47.669924+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/oauth-providers.ts

## Purpose
Pinia store holding the list of enabled OAuth providers for this deployment, plus pure helpers for rendering one login button per provider. The list is a deployment fact rather than per-visitor state, so it is fetched once and reused instead of refetched on every mount.

## Key elements
- `OAUTH_CALLBACK_ERRORS`: the closed set of `?error=` codes the backend's OAuth callback redirects with, taken from `REDIRECT_QUERY_ENUMS.completeOAuthLogin.error` in the API contract. It is exported from here so components don't import the contract tables directly.
- `providerLabel(provider)`: returns a display name. It uses an override from an internal map (currently only `github` → `GitHub`), otherwise the registry key capitalized. Unknown providers still render.
- `oauthStartUrl(provider, { continueTo?, locale? })`: builds the backend start-login URL, `<axios baseURL>/account/oauth/<provider>` plus an optional query string. Falsy `continue` and `locale` values are dropped.
- `useAccountOAuthProvidersStore`: Pinia store with id `account-oauth-providers`, written in Composition API form. It exposes:
  - `providers`: `ref<string[]>`, empty until loaded.
  - `loading`: the loading flag from the toolkit's `useStructureRestApi`.
  - `fetchProviders()`: loads the list once. After a successful load it returns the cached list. It reads `config.oauthProviders` through `loadConfig()`, wrapped in the toolkit's `fetchAny`.

## Relationships
- The header comment names `Login.vue` and `Signup.vue` as the consumers of the store and helpers. Those files are not among the graph neighbors.
- The graph neighbors are `src/modules/account/components/OAuthButtons.vue`, `src/modules/account/components/ProfileConnectedAccounts.vue`, `src/modules/account/views/OAuthCallback.vue`, `src/modules/account/index.ts` and `src/modules/account/tests/oauth.spec.ts`. Their import details are not visible from this file.
- `OAuthCallback.vue` is presumably where `OAUTH_CALLBACK_ERRORS` is used, since the constant describes the callback's `?error=` codes.
- External dependencies are `@guebbit/vue-toolkit` (`useStructureRestApi`), `@api/routes` and `@types` (contract enums and `StartOAuthLoginParams`), plus the project's config loader, axios client and query client under `@/infrastructure`.

## Notes
- `oauthStartUrl` builds the query by hand because the link must be a real top-level browser navigation, not an API or router call. It uses `satisfies StartOAuthLoginParams`, so renaming a parameter in the contract breaks the build.
- The URL prefix comes from the axios instance rather than `import.meta.env`. This follows the runtime `__APP_CONFIG` override used by the e2e shard runner, which a build-time env read cannot see.
- `fetchProviders` swallows errors and resolves with the current `providers`, so no toast is shown. `loaded` stays `false` after a failure or a missing config, so the next mount retries. A transient failure is never cached as "no providers".
- The UI renders no buttons when the list is empty, meaning no provider is configured.
