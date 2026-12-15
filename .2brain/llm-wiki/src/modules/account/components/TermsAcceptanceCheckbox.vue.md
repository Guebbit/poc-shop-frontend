---
source: src/modules/account/components/TermsAcceptanceCheckbox.vue
generated_at: 2026-12-14T10:12:13.843567+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/TermsAcceptanceCheckbox.vue

## Purpose
An unticked "I accept the Terms and have read the privacy notice" checkbox. It is shared by the signup page and the password-reset page. The password-reset page asks for it when the account holds no Terms record, such as the setup page of a staff-created account. The holder's own tick is the record, so the component never pre-ticks it.

## Key elements
- **`v-model` (`accepted`)**: a `defineModel<boolean>` that defaults to `false`. It is bound to the inner `v-checkbox`.
- **`privacyLink`**: a computed value from `localizedLinkIfRouted(router, 'StaticPrivacy')`. It is `undefined` when the build has no `site` module.
- **Template**: a Vuetify `v-checkbox` whose label is rendered with `i18n-t` using the keypath `signup-page.text-terms`. Two slots are filled in:
  - `#terms`: a `RouterLink` to the `StaticTerms` route, built with `routerLinkI18n`. Its text is `static-pages.terms.title`.
  - `#privacy`: a `RouterLink` when `privacyLink` is defined. Otherwise it shows `static-pages.privacy.title` as plain text.

## Relationships
- **`src/modules/account/views/Signup.vue`** and **`src/modules/account/views/PasswordResetConfirm.vue`**: both use this component as the Terms acceptance field.
- **`src/modules/account/index.ts`**: this is the account module's entry point and sits next to the component in the graph. Nothing in the file shows how the two interact.

## Notes
- `site` is not a dependency of this module, so the privacy link is looked up through the router. This is why the privacy title degrades to plain text.
- Both links use `@click.stop`. Vuetify makes the whole label clickable, so without it a link click would also toggle the checkbox.
- Attributes such as `data-test` and the field-error props fall through to the checkbox.
- The label keypath is `signup-page.text-terms` even though the password-reset page also uses it.
- Link helpers come from `@/i18n/router-link.ts` (`routerLinkI18n`) and `@/kernel/route-link.ts` (`localizedLinkIfRouted`).
