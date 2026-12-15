---
source: src/modules/account/composables/use-countdown.ts
source_sha256: 1caff83be3b7ef960a8c4eaaacc9d58697d5502b4bff60c39fcb6304c28f612a
context_sha256: 1f0c0aaa01a9def03b14d5d77d096f459fb7cd9f7dd0cbd87ea9f270461f6255
generated_at: 2026-12-14T10:13:02.923765+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/composables/use-countdown.ts

## Purpose
Provides a single ticking "seconds left" primitive for Vue, plus helpers built on it. The countdown is derived from a server-supplied deadline rather than a client-guessed duration, and the `setInterval` runs only while a deadline is set. It serves the login challenge, an enrollment's delivered code, and the store-owned resend cooldown, which differ only in where the deadline comes from.

## Key elements
- **`useCountdown(deadline)`**: takes a `Ref<number | undefined>` holding an epoch-ms deadline. Returns `{ secondsLeft }`, a computed that is the whole seconds remaining (`Math.ceil`), or `0` once the deadline has passed or when there is none.
  - A `flush: 'sync'` watcher on `deadline` stops any running tick. If the deadline is defined, it refreshes `now` immediately and starts a 1s interval.
  - The interval is cleared on a new deadline, when `secondsLeft` reaches zero, and via `onScopeDispose`.
- **`useExpiryCountdown(expiresAt)`**: wraps `useCountdown` for ISO timestamp strings (`Ref<string | undefined>`), parsing with `Date.parse`. An empty or undefined value means no deadline. Returns the same `{ secondsLeft }`.
- **`useCountdownAnnouncement(secondsLeft, message, expiredMessage)`**: returns `{ announcement }`, a `ref<string>` for a screen-reader live region. It updates only when a threshold is crossed (60, 30, 10, or expired at 0), not on every tick.
  - `message(threshold)` receives the threshold crossed, not the exact second.
  - `expiredMessage()` is a getter, so a locale switch mid-countdown is picked up when it fires.
- **`ANNOUNCEMENT_THRESHOLDS`** (not exported): `[0, 10, 30, 60]`.

## Relationships
The neighbors are listed as related in the dependency graph. The file itself imports only from `vue`, and the neighbors' contents are not shown here.
- `src/modules/account/tests/use-countdown.spec.ts` is the spec for this file.
- The module's consumers are the login challenge, an enrollment's delivered code, and the store-owned resend cooldown. These plausibly map to `src/modules/account/views/TwoFactorChallenge.vue`, `src/modules/account/components/TwoFactorEnroll.vue` and `src/modules/account/stores/two-factor.ts`, but the file does not name them.
- `src/modules/account/index.ts` and `src/modules/account/views/Profile.vue` are also graph neighbors; this file does not describe how they use it.

## Notes
- `now` is reset to `Date.now()` synchronously when a deadline is set. This avoids drift, since the scope (for example a long-lived store) may have been created long before. Without `flush: 'sync'`, one flush cycle would read a stale `now`.
- `secondsLeft` calls `stop()` from inside the computed when it reaches zero. This is a side effect in a computed, and it relies on the computed being read.
- `ANNOUNCEMENT_THRESHOLDS` is deliberately ascending. The lookup uses `Array#find` to get the tightest mark with `seconds <= mark`. A descending list would match 60 for every value down to 31 and never reach 30.
- Announcements use bands, so a jump such as 65 to 25 still announces the 30s mark once. `announcedThreshold` prevents repeats while `secondsLeft` stays inside a band.
- `announcement` is never cleared. The last text persists until the next threshold, or indefinitely once expired, because an emptied live region announces nothing.
- The announcement is meant for a separate live region. The visible ticking number should stay outside any live region so screen readers are not flooded.
- Both `useCountdown` and `useCountdownAnnouncement` register watchers and `onScopeDispose`, so call them within a Vue effect scope (component setup or a store).
