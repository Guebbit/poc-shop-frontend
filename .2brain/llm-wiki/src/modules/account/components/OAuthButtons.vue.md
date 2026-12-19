---
source: src/modules/account/components/OAuthButtons.vue
source_sha256: 83cbe7430cf893acc9bda4cf7554e0f9ef6b432d59758ec935547f30c8ada86d
context_sha256: 0f1a1dd7e39794c2a4b78b4447872281586f0db907d93a00ffa87120006c7821
generated_at: 2026-12-19T11:08:06.878454+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/OAuthButtons.vue

## Purpose
The "Continue with <provider>" block shared by the Login and Signup views. It renders a divider, one button per enabled OAuth provider, and a notice linking to the terms and privacy pages. A first sign-in with a provider creates the account, so the notice is where the terms are shown to the visitor (per the file's docs, the backend stamps the acceptance when it creates that account). It renders nothing when no provider is enabled.

## Key elements
- **`<script setup>` with no props or emits.** The component is self-contained and reads everything from stores, the router and i18n.
- **`oauthProviders`.** Comes from `storeToRefs(useAccountOAuthProvidersStore())`. The component calls `fetchProviders()` on setup and deliberately does not await it, with an ESLint disable for the floating promise. The comment says `fetchProviders` falls back to the providers already held.
- **`continueTo`.** A computed that returns `route.query.continue` only when `isSameOriginPath` accepts it, and `undefined` otherwise.
- **`privacyLink`.** A computed built with `localizedLinkIfRouted(router, 'StaticPrivacy')`. It is `undefined` when the build has no `site` module.
- **Template.**
  - A `v-if` on `oauthProviders.length > 0` wraps everything.
  - A `v-divider` pair surrounds the `oauth.divider` text.
  - A `v-btn` per provider has `data-test="oauth-<provider>"`. Its `href` is `oauthStartUrl(provider, { continueTo, locale })`, and its label is `oauth.continue-with` with `providerLabel(provider)`.
  - An `<i18n-t keypath="oauth.text-terms-notice">` paragraph (`data-test="oauth-terms-notice"`) has `#terms` and `#privacy` slots.
  - The `#terms` slot is a `RouterLink` to `StaticTerms`, built with `routerLinkI18n`.
  - The `#privacy` slot is a `RouterLink` when `privacyLink` exists, and plain title text otherwise.

## Relationships
- **`src/modules/account/stores/oauth-providers.ts`**: supplies `useAccountOAuthProvidersStore`, `oauthStartUrl` and `providerLabel`. This is the source of the provider list and the start URLs.
- **`src/modules/account/views/Login.vue` and `src/modules/account/views/Signup.vue`**: the two views that use this block.
- **`src/modules/account/tests/oauth-buttons.spec.ts`**: the test for this component. The `data-test` attributes on the buttons and the notice are presumably its hooks.
- **`src/modules/account/index.ts`**: a graph neighbor, but this file shows no direct interaction with it.

## Notes
- The buttons use `v-btn`'s `href` prop, so each one is a real `<a href>`. A comment in the template explains that the redirect needs a genuine top-level navigation, which a `RouterLink` or click handler can't provide.
- `site` is not a dependency of the account module. The privacy link is therefore looked up through the router at runtime, and the title falls back to plain text when the route is absent. The terms link is always a `RouterLink` to `StaticTerms`.
- Only a same-origin `?continue=` value is forwarded to the OAuth start URL. This lets the provider round trip end where a plain login would have.
- The same-origin check, the `routerLinkI18n` helper and the `localizedLinkIfRouted` helper come from shared `@/` modules (`infrastructure/utils`, `i18n`, `kernel`) outside this module's graph neighbors.
