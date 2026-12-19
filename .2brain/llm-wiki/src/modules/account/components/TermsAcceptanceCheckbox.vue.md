---
source: src/modules/account/components/TermsAcceptanceCheckbox.vue
generated_at: 2026-12-19T11:09:04.082496+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/TermsAcceptanceCheckbox.vue

## Purpose
An unticked "I accept the Terms and have read the privacy notice" checkbox, shared by the signup page and the password-reset page. The password-reset page asks for it when the account has no Terms record, such as the setup page of a staff-created account. Nothing pre-ticks it, because the holder's own tick is the record of acceptance.

## Key elements
- **`accepted`**: a `defineModel<boolean>` with a default of `false`. It is the `v-model` and holds whether the box is ticked.
- **`privacyLink`**: a computed value from `localizedLinkIfRouted(router, 'StaticPrivacy')`. It is `undefined` when the build has no route for the privacy page.
- **Template**: a `v-checkbox` whose label is an `i18n-t` using the keypath `signup-page.text-terms`. It fills two slots:
  - `#terms` is a `RouterLink` to the `StaticTerms` route, built with `routerLinkI18n`. The text is `static-pages.terms.title`.
  - `#privacy` is a `RouterLink` to `privacyLink`. If `privacyLink` is `undefined`, it shows the `static-pages.privacy.title` text without a link.

## Relationships
- `src/modules/account/views/Signup.vue` and `src/modules/account/views/PasswordResetConfirm.vue` use this component as their terms checkbox.
- `src/modules/account/index.ts` is the account module's entry point and is a graph neighbor. This file shows no direct interaction with it.
- It also depends on `routerLinkI18n` (from `@/i18n/router-link.ts`), `localizedLinkIfRouted` (from `@/kernel/route-link.ts`), `vue-router` and `vue-i18n`. These are imports, not graph neighbors.

## Notes
- Attributes such as `data-test` and the field-error props fall through to the inner checkbox.
- The `site` module is not a dependency, so the privacy link is looked up through the router at runtime instead of being imported. Without `site`, the privacy title is plain text.
- Both links use `@click.stop`. Vuetify makes the whole label clickable, so without it a link click would also toggle the checkbox.
- The label text uses the `signup-page.text-terms` key even when the component is shown on the password-reset page.
