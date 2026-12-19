---
source: src/modules/account/tests/staff-enrollment-banner.spec.ts
<<<<<<< HEAD
source_sha256: 0c12535718593245c91db1e84fdd108790787a809d701861bf91df198d5ba3de
context_sha256: 9abb0c06fcc02b9247cab07186f964ce2b2a4705599ceb17afa73fc31abd5885
generated_at: 2026-12-14T10:31:47.264414+00:00
=======
generated_at: 2026-12-19T06:16:43.132347+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/staff-enrollment-banner.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest spec for the `AppStaffEnrollmentBanner` component. It checks that the banner is driven by the server-published `secondFactorRequired` flag, not by a role name. A staff role that already holds an app sees nothing, and a guest never sees the banner.

## Key elements
- **`session`**: A mock session store with two refs. `viewer` is `{ email, role? } | undefined`. `secondFactorRequired` is a boolean that defaults to `false`.
- **`vi.mock('@/infrastructure/session.ts', ...)`**: Replaces `useSessionStore` so it returns the `session` object.
- **Other mocks**:
  - `vue-router`: `RouterLink` becomes a bare `<a><slot /></a>`.
  - `src/i18n/router-link.ts` (imported as `@/i18n/router-link.ts`): `routerLinkI18n` returns its argument unchanged.
  - `vue-i18n`: `useI18n().t` returns the key.
- **`mountBanner()`**: Mounts the component with a real `createPinia()` and the app's `vuetify` plugin.
- **`beforeEach`**: Resets `viewer` to `undefined` and `secondFactorRequired` to `false`.
- **Test cases**:
  - A guest with the flag set sees no banner.
  - A signed-in `manager` with the flag off sees no banner.
  - A `manager` with the flag on sees the banner and the go link.
- **Selectors**: `[data-test="staff-enrollment-banner"]` and `[data-test="staff-enrollment-go"]`.

## Relationships
- Tests `src/modules/account/components/AppStaffEnrollmentBanner.vue`, which it imports and mounts. The component's render conditions (a viewer is present and `secondFactorRequired` is true) are checked through those `data-test` hooks.
- The component reads from the session store, which this spec mocks.

## Notes
- The guest case sets the flag to `true` with no viewer. This confirms that a lingering flag doesn't show the banner without a viewer.
- The role (`manager`) is incidental. The visible-vs-hidden outcome changes only with `secondFactorRequired`.
- Translation keys are returned as-is, so the tests don't depend on locale text.
>>>>>>> core
