---
source: src/modules/account/tests/staff-enrollment-banner.spec.ts
generated_at: 2026-12-19T11:15:45.158544+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/staff-enrollment-banner.spec.ts

## Purpose
Vitest spec for `AppStaffEnrollmentBanner`. It checks that the banner is driven by the server's `secondFactorRequired` flag rather than by a role name. A staff role that already holds an app sees nothing, and a guest never sees the banner.

## Key elements
- `session`: a mock session store with two refs, `viewer` (`{ email, role? }` or `undefined`) and `secondFactorRequired` (boolean).
- `vi.mock('src/infrastructure/session.ts', …)`: replaces `useSessionStore` so it returns `session`. The spec imports it through the `@/infrastructure/session.ts` alias.
- `vi.mock('vue-router', …)`: keeps the real module but stubs `RouterLink` as `<a><slot /></a>`.
- `vi.mock('src/i18n/router-link.ts', …)`: makes `routerLinkI18n` return its argument unchanged. The spec imports it through the `@/i18n/router-link.ts` alias.
- `vi.mock('vue-i18n', …)`: makes `useI18n().t` return the key.
- `mountBanner()`: mounts the component with a real `createPinia()` and the real `vuetify` plugin from the `@/ui/vuetify` alias.
- `beforeEach`: resets `viewer` to `undefined` and `secondFactorRequired` to `false`.
- Test cases, each looking up `[data-test="staff-enrollment-banner"]`:
  - **Guest:** no banner, even when `secondFactorRequired` is `true`.
  - **Signed-in `manager` with the flag `false`:** no banner.
  - **Signed-in `manager` with the flag `true`:** the banner is rendered, and so is the `[data-test="staff-enrollment-go"]` element.

## Relationships
- Imports and mounts `src/modules/account/components/AppStaffEnrollmentBanner.vue`, the only component under test.
- The component's session, router-link and i18n dependencies are all mocked here. The spec relies on the component reading `viewer` and `secondFactorRequired` from `useSessionStore`.

## Notes
- The `data-test` selectors `staff-enrollment-banner` and `staff-enrollment-go` must stay in the component template for these tests to pass.
- Only `manager` is used as a role, but the second test shows the role alone doesn't trigger the banner. The flag has to be set.
- Because `t` returns the key, any text assertions would be against i18n keys. These tests only check existence.
