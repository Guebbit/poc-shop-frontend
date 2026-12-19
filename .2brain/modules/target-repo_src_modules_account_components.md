---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/account/components/
files: 21
updated: 2026-12-19T12:38:35.094429+00:00
---

# src/modules/account/components/

## Purpose

This module holds the Vue components behind the `account` feature. They cover sign-in and sign-up helpers, the profile page panels, two-factor enrolment, step-up re-authentication, and shell-level banners and dialogs. It also supplies the account module's contributions to the privacy page. A build without `account` shows none of these.

## Key parts

- **Profile page panels** (`Profile*.vue`)
  - `ProfileAbout` shows the role, dates, accepted Terms and statistics consent, read-only.
  - `ProfileAvatar` uploads or removes the profile picture immediately, with no save step.
  - `ProfilePasswordChange` is a collapsible form that asks for the current password.
  - `ProfileConnectedAccounts` lists linked OAuth providers, and lets the user unlink them or connect new ones.
  - `ProfileSessions` lists live device sessions and can revoke one or all.
  - `ProfilePermissions` is a read-only list of what the account may do, taken from the rules the server published. It also warns when a staff role still needs an authenticator app.
  - `ProfileExportData` requests a GDPR export and shows its status (building, ready or failed).
  - `ProfileDeleteAccount` locks the account and schedules erasure after confirmation.
  - `ProfileTwoFactor` manages 2FA methods and shows the backup-codes count.
- **Two-factor enrolment**
  - `TwoFactorEnroll` arms one method. It branches on `setup.delivers`, not on the method name.
  - `TwoFactorBackupCodes` is the one-time backup-codes screen, shown right after a method is armed on an account that had no codes.
- **Auth-form helpers**
  - `OAuthButtons` is the "Continue with <provider>" block used by Login and Signup. It renders nothing when no provider is enabled.
  - `PasswordStrengthMeter` is an advisory-only strength bar that never blocks submission.
  - `TermsAcceptanceCheckbox` is an unticked terms checkbox shared by signup and password reset.
  - `LinkTokenConfirmCard` is the shared card for pages where a link in an email is the credential. The token is prefilled from the URL fragment and spent only on a button press, so a mail scanner can't use it.
- **Shell-level components**
  - `AppVerificationBanner` asks users with an unverified email to confirm it, and can re-send the email.
  - `AppStaffEnrollmentBanner` tells staff to set up an authenticator app. It keys off the server's `secondFactorRequired` flag.
  - `IdleSessionDialog` warns two minutes before the staff idle or lifetime limit ends the session. The server enforces both limits regardless.
  - `ReauthDialog` is the step-up dialog. It asks for a password, or for a mailed code on a passwordless account, plus a second-factor code when the challenge requires one.
- **Privacy-page contributions**
  - `AccountPrivacyItem` is the account-deletion item for the `privacy-sections` slot.
  - `AccountStorageRows` lists the sign-in cookie and storage rows for the `privacy-storage` slot.

## How it connects

- **`src/modules/account/`**: this is the module's own directory. The components are used by its views and stores. For example, `ProfileExportData` points at `views/AccountExportDownload.vue`, and `ProfileDeleteAccount` and `ReauthDialog` call the profile and reauth stores.
- **`src/infrastructure/`**: the module reaches the app shell and shared services through it. `LayoutDefault.vue` mounts `IdleSessionDialog` and `ReauthDialog` (the latter beside `<DialogHost />`), and the shell-level banners appear on every page. `ReauthDialog` and `ProfileConnectedAccounts` rely on the server's step-up challenge, and `ProfileDeleteAccount` uses the shared confirmation dialog. The privacy-page components plug into the `privacy-sections` and `privacy-storage` slots.

## Where to start

- `ReauthDialog.vue` shows how step-up authentication works across the app.
- `ProfileTwoFactor.vue` is the most involved profile panel. It ties together enrolment, backup codes and the shared code prompt.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_account_components["src/modules/account/components/"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_account_components --- m_src_infrastructure
    m_src_modules_account_components --- m_src_modules_account
    style m_src_modules_account_components stroke-width:3px
```

[[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]]

## Files
- `src/modules/account/components/AccountPrivacyItem.vue` — A small Vue component that the `account` module contributes to the `privacy-sections` slot. It renders one list item in the red box on the privacy page. That item covers account deletion, which waits out a grace period before it is final. Because it is contributed through the slot, a build without the `account` module shows none of it. The file holds only a description of the legal text the operator must write. It doesn't hold the final text.
- `src/modules/account/components/AccountStorageRows.vue` — A Vue component that renders the account module's cookie and browser-storage rows for the privacy page. These are the entries that keep a visitor signed in (`session`, `isAuth`, `rememberMe`, the device marker) and the OAuth hand-off keys. It outputs a single `<tbody>`, which the module contributes to the `privacy-storage` slot. A build without `account` therefore lists none of these rows.
- `src/modules/account/components/AppStaffEnrollmentBanner.vue` — A warning banner, mounted in the app shell so it appears on every page, that tells a signed-in staff member they must set up an authenticator app. Until one is armed, their staff role grants nothing and the staff menu is absent, so the banner explains why and links to the profile page. It relies on the server's `secondFactorRequired` flag (from the `abilities` of `GET /account`), not on role names.
- `src/modules/account/components/AppVerificationBanner.vue` — A shell-level warning banner asking signed-in visitors with an unverified email to confirm it. It is mounted so it shows on every page, because checkout rejects unverified addresses (`EMAIL_NOT_VERIFIED`) and warning users only at checkout is too late. Its one action is re-sending the verification email.
- `src/modules/account/components/IdleSessionDialog.vue` — The "still there?" prompt for the staff idle timeout. It is mounted once by `LayoutDefault.vue` and counts down from the server's numbers (`idle.endsAt` and `lifetimeEndsAt`). It opens two minutes before the session would end, whichever limit comes first, so someone who is reading rather than acting is warned instead of dropped (WCAG 2.2.1). The server enforces both limits regardless; this dialog is a courtesy.
- `src/modules/account/components/LinkTokenConfirmCard.vue` — Shared card for "the link in your email is the credential" pages. It shows one token field, prefilled from the URL fragment, plus a submit button and an in-place error. The owning page supplies wording, `data-test` hooks, the store call that spends the token, and the success route. This component handles the rest: reading and scrubbing the fragment, validation, the success toast and the redirect. Submission is a button press, not an auto-fire on mount, so a mail scanner prefetching the URL can't spend the token.
- `src/modules/account/components/OAuthButtons.vue` — The "Continue with <provider>" block shared by the Login and Signup views. It renders a divider, one button per enabled OAuth provider, and a notice linking to the terms and privacy pages. A first sign-in with a provider creates the account, so the notice is where the terms are shown to the visitor (per the file's docs, the backend stamps the acceptance when it creates that account). It renders nothing when no provider is enabled.
- `src/modules/account/components/PasswordStrengthMeter.vue` — A live, advisory-only password strength bar. It takes a `password` string, scores it through `usePasswordStrength`, and shows a coloured Vuetify progress bar with a translated label. It renders nothing for an empty password and never blocks submission, because the schema and the server's own checks are the actual gate. The breach warning is a separate component and is not duplicated here.
- `src/modules/account/components/ProfileAbout.vue` — A read-only "About" card on the account profile page. It shows what the account is: its role, creation and verification dates, the accepted Terms (version and date), and the statistics (analytics) consent answer. It reads the profile that the page has already loaded and renders nothing when there is no profile.
- `src/modules/account/components/ProfileAvatar.vue` — The profile picture panel on the account page. It has a file picker that uploads as soon as a file is chosen (there is no separate save step, because the picture is not part of the details form below it) and a button to remove the current picture. Upload and remove act on the same single picture, so they share one error surface.
- `src/modules/account/components/ProfileConnectedAccounts.vue` — Vue SFC panel on the profile page that lists the OAuth sign-in providers (e.g. Google, GitHub) linked to the current account. It lets the user remove a link after a confirmation and connect providers that the deployment offers but the account hasn't linked yet. The panel never asks for a password. Sensitive actions rely on the server's shared step-up challenge, which the interceptor's prompt handles.
- `src/modules/account/components/ProfileDeleteAccount.vue` — A self-contained card with a single "delete account" button for the profile page. Clicking it opens the shared confirmation dialog. If the visitor accepts, it asks the profile store to lock the account and schedule its erasure. On success it sends the visitor Home with a toast giving the erasure date. On failure it shows an inline error next to the button instead of a toast.
- `src/modules/account/components/ProfileExportData.vue` — A profile-page card that lets a user request a GDPR export of their own data. The API builds the export in the background and emails a link to a download page (`src/modules/account/views/AccountExportDownload.vue`). The card shows the export's current status: building, ready until a date, or failed. The status is read on load, so a reload or another device shows the same state.
- `src/modules/account/components/ProfilePasswordChange.vue` — A collapsible "change password" form for the profile page. The visitor proves their current password and sets a new one, with no email round-trip (unlike the reset flow). The form sits behind a toggle button so the profile page doesn't open with three forms visible at once.
- `src/modules/account/components/ProfilePermissions.vue` — A read-only card for the profile page that lists what the current account may do, one line per subject, based on the rules the server published to the session. It grants nothing; the server re-checks every write. It also shows a warning when a staff role still needs an authenticator app (second factor).
- `src/modules/account/components/ProfileSessions.vue` — Device-sessions panel for the account profile. It lists the visitor's live sign-ins as sessions, lets them revoke each one individually, and offers a "logout everywhere" button. Revoking the current session counts as a logout on the API side, so the component navigates away afterwards.
- `src/modules/account/components/ProfileTwoFactor.vue` — The account's two-factor authentication panel. It lists armed 2FA methods (each removable; an armed one also replaceable), shows methods that could still be added, and shows the backup-codes count. Every mutation requires a code from an existing factor, collected through one shared code-prompt dialog, on top of the fresh-auth the route already demands (handled by `ReauthDialog.vue` before these calls are reached).
- `src/modules/account/components/ReauthDialog.vue` — Step-up re-authentication dialog, mounted once by `LayoutDefault.vue` beside `<DialogHost />`. It asks the server which method this account can use, then shows either a password field or, for a passwordless account, a "send code" button plus a field for the mailed code. When the server's challenge demands a second factor (`details.methods` includes `otp`), an extra field is shown and its code is sent in the same call. On submit it calls `useReauthStore().reauth()` itself. A wrong answer keeps the dialog open for another try.
- `src/modules/account/components/TermsAcceptanceCheckbox.vue` — An unticked "I accept the Terms and have read the privacy notice" checkbox, shared by the signup page and the password-reset page. The password-reset page asks for it when the account has no Terms record, such as the setup page of a staff-created account. Nothing pre-ticks it, because the holder's own tick is the record of acceptance.
- `src/modules/account/components/TwoFactorBackupCodes.vue` — The one-time backup-codes screen for two-factor enrolment. It is shown once, right after a method is armed on an account that had no backup codes. The codes are never retrievable again, so the screen blocks until the user confirms they saved them. The user can copy the codes or download them as a text file.
- `src/modules/account/components/TwoFactorEnroll.vue` — Enrollment card for arming one two-factor method. On mount it starts a setup (unless the parent already supplies one), then renders either a device-method half (QR code plus manual-entry secret) or a delivered-method half (a "code sent to…" message, expiry countdown and resend button), with a code field and confirm/cancel actions. It is method-agnostic: it branches only on `setup.delivers`, never on the `method` string.

---
[[target-repo_INDEX|← target-repo index]]
