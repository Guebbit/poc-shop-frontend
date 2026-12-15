---
source: src/modules/account/components/TwoFactorEnroll.vue
source_sha256: 952f974199c842eb3b3f131fc22ae95456c6568a7a92412ec27f5fe943023a1e
context_sha256: 828e1e9d7984cdf1fd256e4a4c7531df11dc400cd89ce985f73bafade22e3d6e
generated_at: 2026-12-14T10:12:46.103478+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/TwoFactorEnroll.vue

## Purpose
Enrollment card for arming one two-factor method. On mount it starts a setup (unless the parent already supplies one), then renders either a device-method half (QR code plus manual-entry secret) or a delivered-method half (a "code sent to…" message, expiry countdown and resend button), with a code field and confirm/cancel actions. It is method-agnostic: it branches only on `setup.delivers`, never on the `method` string.

## Key elements
- **Props**: `method` (wire name of the method) and optional `initialSetup` (a setup answer the parent already holds, for the code-proved replace/second-method case, so a wrong code stays in the parent's prompt rather than closing the dialog).
- **Emit `close(backupCodes?)`**: fired on success (with one-time backup codes when the account held none, else `undefined`) or on abandon. The parent closes the dialog either way.
- **`setup` ref**: the pending `TwoFactorSetup`, held locally rather than in the store because it carries the TOTP secret and `otpauthUri`.
- **`onMounted`**: uses `initialSetup` if present. Otherwise it calls `twoFactor.setupMethod(method)`. On failure it shows a toast via `notifyErrorMessages` and calls `closeAndClear`.
- **`qrCodeDataUrl` + `watch`**: renders `setup.otpauthUri` to a data URL with `qrcode` (`immediate: true`). Errors go to the ambient error handler.
- **`useExpiryCountdown` / `useCountdownAnnouncement`**: count down to `setup.expiresAt` and produce a screen-reader announcement.
- **`handleResend`**: calls `sendMethodCode(method)` and replaces `setup` with `{ ...delivery, method, delivers: true }`.
- **`handleConfirm`**: calls `confirmMethod(method, code)` and emits `close` with the result's `backupCodes`.
- **`closeAndClear`**: emits `close`, then calls `twoFactor.abandonSetup()`, with errors sent to the ambient handler.
- **`useBlockingError`**: one `codeError`, with `report` and `clear`, shared by resend and confirm and shown through `InlineErrorAlert`.
- **Template**: `data-test` hooks are `two-factor-enroll`, `-secret`, `-code`, `-error`, `-cancel` and `-confirm`, plus `two-factor-resend`. The confirm button is disabled while `code` is empty.
- A separate plain `<script>` block sets `name: 'TwoFactorEnroll'`.

## Relationships
- **`src/modules/account/stores/two-factor.ts`**: provides `useAccountTwoFactorStore`. The component calls `setupMethod`, `sendMethodCode`, `confirmMethod` and `abandonSetup`. It reads `delivery`, `secondsUntilResend`, `sendingCode` and `confirmingCode` through `storeToRefs`.
- **`src/modules/account/composables/use-countdown.ts`**: supplies `useExpiryCountdown` and `useCountdownAnnouncement`. `src/modules/account/tests/two-factor-enroll-countdown.spec.ts` covers the countdown behavior.
- **`src/infrastructure/utils/logger.ts`**: a graph neighbor, but this file does not import it directly.
- **`src/modules/account/components/ProfileTwoFactor.vue`**: the parent that hosts this card in a dialog and handles `close`. It may also pass `initialSetup`. That wiring is not visible here.
- **`src/modules/account/index.ts`**: the module barrel, which neighbors this file in the graph. This file does not reference it.
- **Other imports**: error-notification, blocking-error and ambient-error helpers from `@/infrastructure/utils/`, `InlineErrorAlert`, `useNotificationsStore` from `@guebbit/vue-toolkit`, `vue-i18n`, and `qrcode`.

## Notes
- Error handling differs by call. The mount `setup` failure is a toast, because the dialog closes at once and an inline alert would have nowhere to show. Resend and confirm failures block the card inline through `codeError` and leave the dialog open.
- Resend uses `send`, not `setup`. Once any factor is armed, `setup` itself asks for a code, so a second method could not resend through it.
- `closeAndClear` calls `abandonSetup` to stop the store's resend `setInterval`. Cancelling, or a failed mount call, would otherwise leave it ticking. `abandonSetup` also re-reads the status so a canceled replace still lists the old method.
- The QR code is generated client-side from `otpauthUri`, so the secret is not sent over the wire a second time. Backup codes and the secret are never stored in the Pinia store.
- The visible ticking countdown is deliberately not a live region. A separate `role="status"` `sr-only` paragraph announces only at 60/30/10s and on expiry.
