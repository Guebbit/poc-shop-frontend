---
source: src/modules/account/tests/idle-session-dialog.spec.ts
source_sha256: d1f7085aa9ae86a86b47fde1e82bb14aeb2fa7313e671a5c72751d2930af9c67
context_sha256: daa00bc5963192d7ea6e398c9024851fdc55c8b0834a26594e2cd9801c144226
generated_at: 2026-12-14T10:23:04.654170+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/idle-session-dialog.spec.ts

## Purpose
Vitest unit spec for `IdleSessionDialog`, the "still there?" prompt of the staff idle timeout. It checks that the dialog opens two minutes before the earlier of the idle deadline or the staff lifetime cap. It also checks that it counts down, that its buttons drive the right store actions, and that it ends the session when the clock runs out. The credential store is mocked, because the store's own calls are covered by `credential.spec.ts`. This file tests only the dialog.

## Key elements
- **Mocked refs**: `idle` (`{ timeoutMs, endsAt }` or `undefined` for a customer), `lifetimeEndsAt`, and `idleSignal` stand in for the credential store's server-provided state.
- **Stubs**: `replace` (router), plus `touchSession`, `signalIdle`, `signalExpired` and `logout` (store actions).
- **`vi.mock`**: replaces `vue-router` (`useRoute` returns path `/plain`, query `{ tab: '1' }`) and `src/modules/account/stores/credential.ts` (`useCredentialStore`).
- **`mountDialog()`**: mounts the component with the Vuetify and i18n plugins. `VDialog` is stubbed with a `v-if="modelValue"` slot wrapper.
- **`withSecondsLeft(s)`** and **`withCapIn(s)`**: set the idle deadline and the lifetime-cap deadline relative to `Date.now()`.
- **`LIMIT_MS`**: 30 minutes, the staff default.
- **Main cases**:
  - A bumped `idleSignal` shows the inactivity notification and calls `replace` with `force: true`.
  - Nothing renders for a customer.
  - The dialog stays closed with more than two minutes left.
  - It opens in the warning window with a countdown (`1:39`).
  - "Stay" calls `touchSession`.
  - "Sign out" calls `logout`.
  - Running out of idle time calls `signalIdle`.
- **Lifetime cap cases**:
  - Warns with no "stay" button and shows the "Save your work" text.
  - Warns even when the idle timeout is off.
  - Still shows "stay" when idle expires first.
  - The dismiss button closes the dialog, and it stays closed when the deadline is re-read.
  - It warns again for a new session whose deadline is far later.
  - Cap expiry calls `signalExpired` and not `signalIdle`.

## Relationships
- Mounts `src/modules/account/components/IdleSessionDialog.vue`, the component under test. The spec finds its elements through `data-test` attributes: `idle-session-dialog`, `-stay`, `-leave` and `-dismiss`.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts`. This registers the module dictionaries the way the app does at boot, so the dialog's text resolves.
- Also uses `i18n` and `loadLocale('en')` from `@/i18n`, `vuetify` from `@/ui/vuetify`, and `useNotificationsStore` from `@guebbit/vue-toolkit` to read notifications.

## Notes
- Fake timers (`vi.useFakeTimers()`) are used throughout, so tests advance time with `vi.advanceTimersByTimeAsync`.
- `beforeEach` resets all stubs and refs, creates a fresh Pinia, and returns `loadLocale('en')`.
- The "stays closed" test for the cap reflects that each server answer shifts the deadline by seconds. A dismissal is therefore tied to the session, not to an exact deadline value. Only a deadline hours away counts as a new session and warns again.
