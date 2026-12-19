---
source: src/modules/account/components/OAuthButtons.vue
source_sha256: 83cbe7430cf893acc9bda4cf7554e0f9ef6b432d59758ec935547f30c8ada86d
context_sha256: 0f1a1dd7e39794c2a4b78b4447872281586f0db907d93a00ffa87120006c7821
<<<<<<< HEAD
generated_at: 2026-12-14T10:08:58.066583+00:00
=======
generated_at: 2026-12-19T06:11:11.129304+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/OAuthButtons.vue

## Purpose
<<<<<<< HEAD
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
=======
The shared "Continue with <provider>" block used by the Login and Signup views. It renders a divider, one button per enabled OAuth provider, and a notice linking to the terms and privacy pages. A first sign-in with a provider creates the account, so the notice is where the visitor is shown the terms. The backend stamps the acceptance when it creates the account. The component renders nothing when no provider is enabled.

## Key elements
- **`oauthProviders`**: a ref taken with `storeToRefs` from `useAccountOAuthProvidersStore()`. It controls whether the block renders and which buttons appear.
- **`fetchProviders()`**: called fire-and-forget (`void`) on setup. The inline lint-disable comment says it falls back to the providers already held. The store's own doc explains why a later mount does not trigger a second request.
- **`continueTo`**: a computed that returns `route.query.continue` only if `isSameOriginPath` accepts it. Otherwise it is `undefined`. It is forwarded onto the OAuth start URL so the provider round trip ends where a plain login would have.
- **`privacyLink`**: a computed from `localizedLinkIfRouted(router, 'StaticPrivacy')`. It is `undefined` when the build has no `site` module.
- **Provider buttons**: a `v-btn` per provider with `data-test="oauth-<provider>"`. Its `href` is `oauthStartUrl(provider, { continueTo, locale })` and its label is `t('oauth.continue-with', { provider: providerLabel(provider) })`.
- **Terms notice**: an `<i18n-t>` with keypath `oauth.text-terms-notice` and `data-test="oauth-terms-notice"`. It has `#terms` and `#privacy` slots.

## Relationships
- `src/modules/account/stores/oauth-providers.ts`: the source of `useAccountOAuthProvidersStore`, `oauthStartUrl` and `providerLabel`.
- `src/modules/account/views/Login.vue` and `src/modules/account/views/Signup.vue`: the consumers of this block.
- `src/modules/account/tests/oauth-buttons.spec.ts`: the component's spec.
- `src/modules/account/index.ts`: the account module's entry point, listed as a graph neighbor.
- It also imports helpers from outside the account module: `isSameOriginPath`, `routerLinkI18n` and `localizedLinkIfRouted`.

## Notes
- The buttons use `v-btn`'s `href` prop to produce a real `<a href>`. The OAuth redirect needs a genuine top-level navigation, which a `RouterLink` or a click handler can't provide.
- The `site` module is not a dependency of this module. The privacy link is therefore looked up through the router, and when the route is absent the privacy title is shown as plain text.
- The terms link always uses `routerLinkI18n({ name: 'StaticTerms' })` and has no fallback.
>>>>>>> core
