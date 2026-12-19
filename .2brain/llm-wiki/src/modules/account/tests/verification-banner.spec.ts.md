---
source: src/modules/account/tests/verification-banner.spec.ts
<<<<<<< HEAD
source_sha256: 139d9431a3d7cb70bffd0e5edbb736a53f661daff590148f9622fad22a6530a7
context_sha256: 9383b7990137c10249b4415c9358c6f31dbb64ea6fec8d2e66be1341a879f93d
generated_at: 2026-12-14T10:34:02.488881+00:00
=======
generated_at: 2026-12-19T06:17:39.509353+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/verification-banner.spec.ts

## Purpose
<<<<<<< HEAD
Vitest spec for `AppVerificationBanner`. It verifies that the banner's visibility depends only on `viewer.verified` from the session, not on shop permissions. An unverified platform-only operator with no `Cart` subject must see it, and a verified customer must not see it merely because they hold `checkout:Cart`.

## Key elements
- `resendEmailVerification`: a `vi.fn` stub for the resend call. It is reset in `beforeEach`.
- `session`: a mocked session store holding `viewer`, a `ref` that is either `{ email, verified }` or `undefined`.
- `vi.mock` calls:
  - `src/infrastructure/session.ts`: `useSessionStore` returns the `session` object.
  - `src/modules/account/email-verification.ts`: `resendEmailVerification` delegates to the stub, and `emailVerifyResendRetryAfter` returns `undefined`.
  - `vue-i18n`: `useI18n().t` returns the key, with `:<seconds>` appended when options are passed.
- `mountBanner`: mounts the component with a real Pinia and the real Vuetify plugin.
- Test cases, each checking for `[data-test="verify-banner"]`:
  - No banner for a guest (no viewer).
  - Banner shown to an unverified visitor.
  - Banner shown to an unverified operator on a platform-only build. This is a regression test for the old `!can('checkout', 'Cart')` check, which hid the banner from operators.
  - Banner hidden once the viewer is verified.

## Relationships
- Mounts `src/modules/account/components/AppVerificationBanner.vue` and asserts on its `verify-banner` test attribute.
- Replaces the component's session store, email-verification module and i18n with mocks, so the tests control the viewer state without a real session.
- Does not mock the permission system. Permissions are irrelevant to what is being tested.

## Notes
- The resend stub and the mocked retry-after function are set up, but no test here clicks resend or checks the countdown.
- `session.viewer` is reset to `undefined` before each test, so every test starts as a guest.
=======
Vitest spec for the `AppVerificationBanner` component. It checks that the banner is shown or hidden according to `viewer.verified` only. Shop permissions such as `checkout:Cart` play no part. This covers platform-only operators who hold no `Cart` subject. They must still see the banner while unverified.

## Key elements
- `resendEmailVerification`: a `vi.fn` stub for the resend call. It is reset in `beforeEach`.
- `session`: a mocked session store holding a `viewer` ref. The ref is either `undefined` (guest) or `{ email, verified }`.
- `vi.mock('@/infrastructure/session.ts')`: mocks `src/infrastructure/session.ts` so `useSessionStore` returns the `session` object.
- `vi.mock('../email-verification.ts')`: mocks `src/modules/account/email-verification.ts`. It replaces `resendEmailVerification` with a call to the stub and makes `emailVerifyResendRetryAfter` return `undefined`.
- `vi.mock('vue-i18n')`: keeps the real module but overrides `useI18n`. `t` returns the key, plus `:<seconds>` when options are passed.
- `mountBanner()`: mounts the component with a real Pinia and the app's Vuetify instance (`@/ui/vuetify`).
- Test cases, all looking for `[data-test="verify-banner"]`:
  - Guest: no banner.
  - Unverified visitor: banner shown.
  - Unverified operator on a platform-only build: banner shown. This is a regression test for the old `!can('checkout', 'Cart')` check, which hid the banner from such operators.
  - Verified visitor: no banner.

## Relationships
- Mounts and tests `src/modules/account/components/AppVerificationBanner.vue`.
- The component's session store, email-verification helpers and i18n are replaced with mocks. The tests assume the component reads `viewer` from the session store and renders an element with `data-test="verify-banner"`.

## Notes
- The tests never set up permissions or a `Cart` subject. The point is that visibility must not depend on them.
- No test clicks resend or exercises the retry-after countdown. Those dependencies are only stubbed.
>>>>>>> core
