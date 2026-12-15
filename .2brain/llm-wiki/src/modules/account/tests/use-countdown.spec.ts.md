---
source: src/modules/account/tests/use-countdown.spec.ts
source_sha256: 2cd2d75832349e5b32dcf29f9a32871f45abe85617e12a34300be0967b85756a
context_sha256: d93dc4d930f52bc4da785e49f4b5f319eccfa40dd83bcc2eae365f0117d7ebde
generated_at: 2026-12-14T10:33:15.779520+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/use-countdown.spec.ts

## Purpose
Vitest spec for `useCountdownAnnouncement` from `use-countdown.ts`. It checks that a screen reader hears only the 60s, 30s and 10s marks and a final "expired" message, not every one of the ~300 ticks in a five-minute challenge. The ticking of `useCountdown` itself is covered elsewhere, through the store (`two-factor-store.spec.ts`, "the resend countdown").

## Key elements
- `message(seconds)`: test stand-in for a caller's i18n callback. It returns `expires in ${seconds}s`.
- `expiredMessage()`: stand-in for the translated "expired" text. It returns `'expired'`.
- `scope` (`EffectScope`): created in `beforeEach` and stopped in `afterEach`. Each test runs the composable inside it via `scope.run(...)`.
- Tests in `describe('useCountdownAnnouncement')`, each driving a `ref` for `secondsLeft` and reading `announcement.value`:
  - Nothing is announced (`undefined`) above the highest threshold.
  - The 60s message appears once `secondsLeft` drops to 60 and stays the same through 45, so there is no per-tick re-announcement.
  - Stepping through 65, 60, 45, 30, 15, 10, 5 yields undefined, then 60, 60, 30, 30, 10, 10.
  - `'expired'` is announced at 0 and held there, including when 0 is set again.
  - A skipped tick still announces the nearest crossed threshold (65 → 25 gives the 30s message).
  - A countdown that starts inside a band (30) announces immediately.

## Relationships
- Imports `useCountdownAnnouncement` from `src/modules/account/composables/use-countdown.ts` and calls it as `useCountdownAnnouncement(secondsLeft, message, expiredMessage)`. It uses the returned `announcement` ref. This is the only code under test.

## Notes
- The tests assert `announcement.value` synchronously right after assigning `secondsLeft`, with no `await nextTick()`. This implies the composable's output updates synchronously, for example as a computed value.
- Per the file's comments, the skipped-tick case guards against a stalled tab or GC pause leaving the countdown silent because an exact threshold value was never seen.
