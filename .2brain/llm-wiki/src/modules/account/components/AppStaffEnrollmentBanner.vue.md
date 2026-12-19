---
source: src/modules/account/components/AppStaffEnrollmentBanner.vue
source_sha256: 8d1e012c4086549933c6a55a4a09375010bf3cc6f5e5b9e5de0c93e053bca15b
context_sha256: e4b3f1ef147ea709b368e301f095947147e37819db92d592035934473dae3b85
generated_at: 2026-12-19T11:07:52.093713+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/AppStaffEnrollmentBanner.vue

## Purpose
A warning banner, mounted in the app shell so it appears on every page, that tells a signed-in staff member they must set up an authenticator app. Until one is armed, their staff role grants nothing and the staff menu is absent, so the banner explains why and links to the profile page. It relies on the server's `secondFactorRequired` flag (from the `abilities` of `GET /account`), not on role names.

## Key elements
- **Named script block**: a plain `<script lang="ts">` that exports `{ name: 'AppStaffEnrollmentBanner' }`. `<script setup>` cannot declare a name, so this supplies one for devtools and `<KeepAlive>`.
- **`t`**: from `useI18n()`. It translates the banner copy, using the keys `staff-enrollment-banner.message` and `staff-enrollment-banner.button`.
- **`viewer`, `secondFactorRequired`**: refs taken from `storeToRefs(useSessionStore())` (`src/infrastructure/session.ts`).
- **Template**: a `v-alert` (warning, tonal, compact, tile) shown only when `viewer && secondFactorRequired`. It carries `data-test="staff-enrollment-banner"`. Its `append` slot holds a text `v-btn` with `data-test="staff-enrollment-go"`. That button links to the `Profile` route through `routerLinkI18n({ name: 'Profile' })`, rendered with `RouterLink` as its component.

## Relationships
- `src/modules/account/index.ts`: the account module's entry point, in the same module as this component.
- `src/modules/account/tests/staff-enrollment-banner.spec.ts`: the spec for this component. It most likely uses the `data-test` hooks `staff-enrollment-banner` and `staff-enrollment-go`.
- Outside the listed neighbors, it reads session state from `useSessionStore` and builds its link with the `routerLinkI18n` helper.

## Notes
- The banner needs both a signed-in `viewer` and `secondFactorRequired`. Otherwise it renders nothing.
- The button navigates to the route named `Profile`, so that route must exist. The link is built with the i18n-aware router-link helper.
