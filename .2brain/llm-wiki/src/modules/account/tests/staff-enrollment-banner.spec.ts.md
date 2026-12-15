---
source: src/modules/account/tests/staff-enrollment-banner.spec.ts
source_sha256: 0c12535718593245c91db1e84fdd108790787a809d701861bf91df198d5ba3de
context_sha256: 9abb0c06fcc02b9247cab07186f964ce2b2a4705599ceb17afa73fc31abd5885
generated_at: 2026-12-14T10:31:47.264414+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/staff-enrollment-banner.spec.ts

## Purpose
Vitest spec for `AppStaffEnrollmentBanner`. It verifies that the banner is driven by the server-published `secondFactorRequired` flag rather than by a role name: staff whose role already has an app set up see nothing, and guests never see it.

## Key elements
- `session`: a mocked session store with two refs, `viewer` (`{ email, role? }` or `undefined`) and `secondFactorRequired` (boolean). It is returned by the mocked `useSessionStore`.
- `mountBanner()`: mounts the banner with a real Pinia (`createPinia()`) and the real Vuetify instance from `@/ui/vuetify`.
- Test cases in `describe('AppStaffEnrollmentBanner')`:
  - Guest with `secondFactorRequired = true`: banner not rendered.
  - Signed-in `manager` with the flag false: banner not rendered.
  - Signed-in `manager` with the flag true: both `[data-test="staff-enrollment-banner"]` and `[data-test="staff-enrollment-go"]` exist.
- `beforeEach` resets `viewer` to `undefined` and `secondFactorRequired` to `false`.

## Relationships
- Mounts and tests `src/modules/account/components/AppStaffEnrollmentBanner.vue`. It relies on that component's `data-test` hooks `staff-enrollment-banner` and `staff-enrollment-go`.
- Mocks modules the component is mounted with: the session store, `vue-router` (`RouterLink` becomes a plain `<a><slot /></a>`), the i18n router-link helper (returns its argument unchanged), and `vue-i18n` (`useI18n().t` returns the key).

## Notes
- Because `t` echoes the key, any text assertions would be against i18n keys. The spec only checks element existence.
- The guest case sets the flag to `true` on purpose, to show that a lingering flag without a viewer does not show the banner.
