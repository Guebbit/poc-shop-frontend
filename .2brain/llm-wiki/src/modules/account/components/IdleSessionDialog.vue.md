---
source: src/modules/account/components/IdleSessionDialog.vue
source_sha256: 2ac95aaa8e3623cd6bfd156520a654dc7f5ddb66aaa6f0e9b7175dfafcdccd1a
context_sha256: c9da4bead541fe4e20c5ed1aeb1a44bd5c798e8c52a64d750d00cf47aa48e26a
generated_at: 2026-12-14T10:08:36.056700+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/IdleSessionDialog.vue

## Purpose
The "still there?" prompt for the staff idle timeout. It is mounted once by `LayoutDefault.vue` and counts down from the server's numbers (`idle.endsAt` and `lifetimeEndsAt`). It opens two minutes before the session would end, whichever limit comes first, so someone who is reading rather than acting is warned instead of dropped (WCAG 2.2.1). The server enforces both limits regardless; this dialog is a courtesy.

## Key elements
- **`WARN_BEFORE_MS`**: 120,000 ms. This is the warning window.
- **`now` / `ticker`**: `now` is a ref updated every second by a `setInterval` that `onMounted` starts and `onUnmounted` clears.
- **`idleRemainingMs` / `capRemainingMs`**: milliseconds left until the idle timeout or the lifetime cap. Each is `undefined` when that limit does not apply.
- **`capFirst`**: true when the lifetime cap ends the session first. It switches the dialog's title, message and buttons.
- **`remainingMs`**: time left on whichever limit comes first.
- **`isOpen`**: true when `remainingMs` is above 0 and within the warning window, and the cap warning has not been dismissed.
- **`countdown`**: `remainingMs` formatted as `m:ss`.
- **`dismissedCapEndsAt` / `capDismissed`**: remember which cap deadline the visitor dismissed. The warning counts as dismissed only while the current deadline is within one warning window of that value.
- **`tick`**: updates `now`. Once the limit has passed, it calls `session.signalExpired()` if the cap came first, otherwise `session.signalIdle()`.
- **`stay`**: calls `session.touchSession()`. Idle mode only.
- **`dismiss`**: closes the cap warning so the visitor can save work. Cap mode only, and the session still ends at the cap.
- **`leave`**: calls `session.logout()`.
- **`watch(idleSignal)`**: when a session ends for inactivity, it shows a toast with `idle-session.ended` via `useNotificationsStore().addMessage`. It then does `router.replace` to the same path, query and hash with `force: true`, so the route guard runs again. A protected page goes to login and a public page stays.
- **Template**: a persistent `v-dialog` with `role="alertdialog"` and ARIA labelling. It is fullscreen on phones through `useFullscreenDialog` and uses `DIALOG_MAX_WIDTH.narrow`. The test hooks are `idle-session-dialog`, `idle-session-leave`, `idle-session-dismiss` and `idle-session-stay`.

## Relationships
- **`src/modules/account/stores/credential.ts`**: `useCredentialStore` supplies the reactive `idle`, `lifetimeEndsAt` and `idleSignal` (read through `storeToRefs`). It also provides the actions `signalIdle`, `signalExpired`, `touchSession` and `logout`.
- **`src/modules/account/tests/idle-session-dialog.spec.ts`**: the spec for this component. It most likely relies on the `data-test` attributes above.
- **`src/modules/account/index.ts`**: the account module entry. The file content does not show how it uses this component.

## Notes
- For customers, `idle` is `undefined`, and so is `lifetimeEndsAt` when the cap is off. The prompt then never opens and nothing is shown.
- The cap deadline is a poor key for a "dismissed" flag. Each later server answer shifts it by seconds, but a new session (a sign-in in another tab, say) shifts it by hours. That is why dismissal is compared against the deadline rather than stored as a boolean.
- When the cap runs out, the session ends through `signalExpired` as an ordinary expiry, because the person was not inactive. Only the idle case triggers the "ended for inactivity" toast and re-navigation.
- Only the cap warning can be dismissed. The idle warning offers just "Stay signed in" or "Leave".
- The expiry logic lives here, not in the app shell, because the dialog is always mounted and the clock belongs to this module.
