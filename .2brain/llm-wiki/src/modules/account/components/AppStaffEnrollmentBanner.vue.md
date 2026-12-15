---
source: src/modules/account/components/AppStaffEnrollmentBanner.vue
generated_at: 2026-12-14T10:08:03.270311+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AppStaffEnrollmentBanner.vue

## Purpose
A warning banner, mounted in the app shell so it appears on every page, that tells a signed-in staff user they must set up an authenticator app (second factor). Until one is armed, the staff role grants nothing and the staff menu is absent, so the banner explains why and links to the profile page. It keys on the server's own answer (`secondFactorRequired` from the `abilities` of `GET /account`), not on a role name.

## Key elements
- **Named `<script>` block**: exports `{ name: 'AppStaffEnrollmentBanner' }` to give the SFC a stable name for devtools and `<KeepAlive>`, because `<script setup>` cannot declare one.
- **`t`** (from `useI18n()`): translates the banner copy (`staff-enrollment-banner.message` and `staff-enrollment-banner.button`).
- **`viewer`, `secondFactorRequired`**: refs obtained with `storeToRefs(useSessionStore())` from `src/infrastructure/session.ts`.
- **Template**: a `v-alert` (warning, tonal, compact, tile) rendered only when `viewer && secondFactorRequired`. Its `#append` slot holds a text `v-btn` that links to the `Profile` route.
- **Test hooks**: `data-test="staff-enrollment-banner"` on the alert and `data-test="staff-enrollment-go"` on the button.

## Relationships
- `src/modules/account/index.ts`: the account module's entry point, which is the neighbor that pulls this component into the module graph.
- `src/modules/account/tests/staff-enrollment-banner.spec.ts`: the spec for this component, presumably using the `data-test` attributes above.
- The component also imports `useSessionStore` (from `src/infrastructure/session.ts`), `routerLinkI18n` (from `src/i18n/router-link.ts`), `RouterLink` from `vue-router`, `useI18n` from `vue-i18n`, and `storeToRefs` from `pinia`.

## Notes
- The button builds its target with `routerLinkI18n({ name: 'Profile' })` and passes `RouterLink` through the `component` prop of `v-btn`, so it navigates as a router link.
- The `viewer` check means nothing renders for anonymous visitors, even if `secondFactorRequired` were true.
