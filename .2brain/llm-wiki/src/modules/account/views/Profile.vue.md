---
source: src/modules/account/views/Profile.vue
source_sha256: eb28357835dafefa14fd953aed86243ea5e45ec6c4470555c35ed55f72a70091
context_sha256: 5723b05ba449b500aa964516a36aadbaa028d028767aebf586da693d1a96cff3
generated_at: 2026-12-14T10:36:38.996180+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/Profile.vue

## Purpose
The profile page for the signed-in visitor. It composes the record-edit form (username, locale, phone, website, analytics consent) with sibling panels for avatar, password, 2FA, connected accounts, sessions, data export, about, permissions and account deletion. It also renders any panels other modules contribute to the `profile-sections` slot. It has two script blocks: a plain one giving the component the name `ProfilePage`, and a `<script setup>` holding the logic.

## Key elements
- **`useAccountProfileStore`**: supplies `profile`, `savingProfile` and `changingPendingEmail` as refs. It also supplies the actions `updateProfile`, `requestEmailChange`, `cancelPendingEmailChange`, `resendPendingEmail` and `fetchProfile`.
- **`onMounted(fetchProfile)`**: the page loads its own record. Session restore only fills the shell's viewer projection, so a hard reload of `/profile` would otherwise leave the form empty. The fetch also obtains the ETag that the first save sends back.
- **`ProfileForm`**: local interface for the form's fields. Every field is optional and nullable, matching how `profile.value` arrives from the store.
- **`useStructureFormValidation`**: toolkit composable, validated against `usersSchema`. It provides `form`, `isDirty`, `resetForm`, `setInitialData`, `validate`, `revealErrors` and `applyServerErrors`. It revalidates when `locale` changes and toasts `generic.fix-errors` on invalid submit.
- **Hydration watcher on `profile`**: sets the baseline (`setInitialData` + `resetForm`) only while the form is not dirty, so typing is never overwritten by server state.
- **`useLeaveGuard(isDirty, () => session.isAuth)`**: warns before unsaved edits are lost. The guard is skipped once the session is no longer authenticated, because a forced sign-out is not a choice to leave.
- **`languageOptions`**: computed list built from `supportedLanguages`, with titles translated from `generic.<code>`.
- **`applyLanguagePreference(saved)`**: after a save, calls `router.replace` with the new `:locale` param. It does this only when the saved locale differs from the current one and is supported. It never rejects.
- **`useBlockingError`**: holds the save's blocked state (`saveError`, `saveErrorType`, `reportSaveError`, `warnSave`, `clearSaveError`), shown inline instead of as a toast.
- **`useStaleRecord`**: handles a 412 response on save. `reloadLatest` re-fetches with `fetchProfile(true)` and re-baselines the form.
- **`submitForm`**:
  - Does nothing but reveal errors if validation fails, and does nothing if the form is clean or a save is already in flight.
  - Builds the request body with `toRequestBody('UpdateAccountBody', …, profile.value)` from `username`, `locale`, `phone`, `website` and `analyticsConsent`.
  - On success, re-baselines the form, toasts `profile-page.success-update`, then applies the language preference.
  - On failure, tries the stale handler, then `applyServerErrors`, and falls back to `reportSaveError`.
  - Both the success and error tails are skipped if `session.viewer.id` changed since the save started.
- **`emailVerifyResendRetryAfter` and `useCountdown`**: imported, with a separate blocking-error state for the pending-email resend/cancel actions. The file content shown ends before their use.

## Relationships
- **`src/modules/account/components/Profile*.vue`** (Avatar, PasswordChange, TwoFactor, ConnectedAccounts, DeleteAccount, Sessions, ExportData, About, Permissions): imported as sibling panels. Each owns its own store slice.
- **`src/modules/account/stores/profile.ts`**: the source of the profile record and its update, fetch and pending-email actions.
- **`src/modules/account/email-verification.ts`** and **`src/modules/account/composables/use-countdown.ts`**: imported for the pending-email resend flow. `emailVerifyResendRetryAfter` comes from the former and `useCountdown` from the latter.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but no use of it is visible in the shown portion.
- **`src/modules/account/tests/profile-page.spec.ts`** and **`src/modules/account/tests/profile-stale-record.spec.ts`**: tests covering the page and the 412 stale-record flow.

## Notes
- Panel order is deliberate: `ProfileDeleteAccount` comes last, so the most destructive control is not reached on the way to the password form or sessions list.
- `imageUrl` is never sent from this form. Only `ProfileAvatar.vue` writes it, and sending it here would overwrite a fresh avatar and orphan the uploaded file.
- `email` is also excluded from the details save. It has its own form and step-up flow.
- An untouched `analyticsConsent` is omitted from the body. An emptied phone or website is sent as `null` rather than `''`.
- The language change is routing only. The locale guard loads and activates the language from the `:locale` param. Switching the i18n runtime here first would make the change invisible to that guard.
- `supportedLanguages` already includes languages reported by `GET /locales` at boot, so new deployment languages appear in the picker without edits here.
