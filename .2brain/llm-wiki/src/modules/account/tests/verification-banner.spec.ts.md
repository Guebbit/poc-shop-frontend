---
source: src/modules/account/tests/verification-banner.spec.ts
generated_at: 2026-12-19T11:16:56.976402+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/verification-banner.spec.ts

## Purpose
Vitest spec for the `AppVerificationBanner` component. It checks that the banner depends only on `viewer.verified` and not on any shop permission. A platform-only operator with no `Cart` subject must still see the banner while unverified. A verified customer must not see it just because they also hold `checkout:Cart`.

## Key elements
- `resendEmailVerification`: a `vi.fn` stub for the resend call. It is reset in `beforeEach`.
- `session`: a mocked session store holding a `viewer` ref. The viewer is either `undefined` or `{ email, verified }`. `vi.mock('@/infrastructure/session.ts')` (that is, `src/infrastructure/session.ts`) makes `useSessionStore` return it.
- `vi.mock('../email-verification.ts')` (that is, `src/modules/account/email-verification.ts`): replaces `resendEmailVerification` with the stub. It also makes `emailVerifyResendRetryAfter` return `undefined`.
- `vi.mock('vue-i18n')`: keeps the real module but overrides `useI18n`. Its `t` returns the key, plus `:<seconds>` when options are passed.
- `mountBanner()`: mounts the component with a real Pinia (`createPinia()`) and the app's Vuetify instance (`@/ui/vuetify`).
- Test cases, all looking for `[data-test="verify-banner"]`:
  - A guest (no viewer) sees no banner.
  - An unverified visitor sees the banner.
  - An unverified operator on a platform-only build sees the banner. This is a regression test for the old `!can('checkout', 'Cart')` check.
  - A verified visitor sees no banner.

## Relationships
- Mounts `src/modules/account/components/AppVerificationBanner.vue`, the only component under test. It relies on that component rendering an element with `data-test="verify-banner"`.
- The session and email-verification mocks stand in for the dependencies the component uses. These are the session store's `viewer` and the resend helpers in the account module's `email-verification.ts`.

## Notes
- The tests never set up shop permissions. They cover the "whatever their shop permissions" case only by leaving them out of the mock.
- No test triggers the resend action. The `resendEmailVerification` stub and the `emailVerifyResendRetryAfter` mock are present but not asserted on.
