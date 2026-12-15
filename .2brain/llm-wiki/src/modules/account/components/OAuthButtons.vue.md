---
source: src/modules/account/components/OAuthButtons.vue
source_sha256: 83cbe7430cf893acc9bda4cf7554e0f9ef6b432d59758ec935547f30c8ada86d
context_sha256: 0f1a1dd7e39794c2a4b78b4447872281586f0db907d93a00ffa87120006c7821
generated_at: 2026-12-14T10:08:58.066583+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/OAuthButtons.vue

## Purpose
The shared "Continue with <provider>" block used by the Login and Signup views. It renders a divider, one button per enabled OAuth provider, and a notice linking to the terms and privacy pages. A first sign-in with a provider creates the account, so this notice is where the visitor is shown the terms (the backend records acceptance when it creates the account). It renders nothing when no provider is enabled.

## Key elements
- `oauthProviders` — provider list taken from `useAccountOAuthProvidersStore()` via `storeToRefs`. The component calls `fetchProviders()` once on setup (fire-and-forget, `void`). The store's docs explain why a later mount doesn't trigger a second request.
- `continueTo` — computed. It is `route.query.continue` only if `isSameOriginPath` accepts it, otherwise `undefined`.
- `privacyLink` — computed from `localizedLinkIfRouted(router, 'StaticPrivacy')`. It is `undefined` when the build has no `site` module.
- Template:
  - Wrapped in `v-if="oauthProviders.length > 0"`.
  - One `v-btn` per provider, with `data-test="oauth-<provider>"`. Its `href` is `oauthStartUrl(provider, { continueTo, locale })`, and its label is `oauth.continue-with` with `providerLabel(provider)`.
  - An `<i18n-t keypath="oauth.text-terms-notice">` paragraph (`data-test="oauth-terms-notice"`) with `#terms` and `#privacy` slots.

## Relationships
- `src/modules/account/stores/oauth-providers.ts` supplies `useAccountOAuthProvidersStore`, `oauthStartUrl` and `providerLabel`.
- `src/modules/account/views/Login.vue` and `src/modules/account/views/Signup.vue` embed this component.
- `src/modules/account/tests/oauth-buttons.spec.ts` tests it.
- `src/modules/account/index.ts` is a graph neighbor. This file does not import it directly.
- Outside the account module it uses `isSameOriginPath`, `routerLinkI18n` and `localizedLinkIfRouted`. It also uses vue-router, vue-i18n and Pinia.

## Notes
- The buttons use `href` rather than a `RouterLink` or click handler on purpose. The OAuth redirect needs a real top-level navigation (see the template comment).
- `site` is not a dependency of the account module. The privacy link is looked up through the router, and without it the title is plain text. The terms link always uses `routerLinkI18n({ name: 'StaticTerms' })`.
- Only a same-origin `?continue=` is forwarded to the OAuth start URL, so the provider round trip ends where a plain login would have.
