---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/account/components/
files: 21
<<<<<<< HEAD
updated: 2026-12-14T15:17:51.090052+00:00
=======
updated: 2026-12-19T06:53:41.610776+00:00
>>>>>>> core
---

# src/modules/account/components/

## Purpose

<<<<<<< HEAD
This module holds the Vue components for the account feature: sign-in and signup helpers, the profile page panels, security flows (re-authentication, two-factor, idle timeout), and the account's contributions to the privacy page. Several of them are mounted in the app shell, so they appear on every page. Others are contributed to slots, so a build without the `account` module shows none of them.

## Key parts

- **Shell-level banners and dialogs**
  - `AppVerificationBanner.vue` asks users with an unverified email to confirm it, because checkout rejects unverified addresses. Its one action is re-sending the verification email.
  - `AppStaffEnrollmentBanner.vue` warns staff users who must set up an authenticator app. It keys on the server's `secondFactorRequired` ability, not on a role name.
  - `IdleSessionDialog.vue` is the "still there?" prompt for the staff idle timeout. It counts down from the server's `idle.endsAt` and `lifetimeEndsAt`, and the server enforces both limits regardless.
  - `ReauthDialog.vue` is the step-up re-authentication dialog. It offers a password or an emailed code, plus an extra field when the challenge demands a second factor. `LayoutDefault.vue` mounts it and the idle dialog once each.
- **Profile page panels** (`Profile*.vue`)
  - `ProfileAbout.vue` and `ProfilePermissions.vue` are read-only. They show the account's role, dates, Terms and consent, and what it may do.
  - `ProfileAvatar.vue` handles the profile picture. `ProfilePasswordChange.vue` changes the password.
  - `ProfileSessions.vue` lists device sessions and lets the user revoke them. `ProfileConnectedAccounts.vue` manages linked OAuth providers.
  - `ProfileTwoFactor.vue` manages two-factor methods and backup codes.
  - `ProfileExportData.vue` requests a GDPR export and shows its status. `ProfileDeleteAccount.vue` locks the account and schedules its erasure.
- **Two-factor enrolment**
  - `TwoFactorEnroll.vue` arms one method. It is method-agnostic and branches only on `setup.delivers`.
  - `TwoFactorBackupCodes.vue` is the one-time backup-codes screen. It blocks until the user confirms they saved the codes.
- **Sign-in and signup helpers**
  - `OAuthButtons.vue` renders the "Continue with <provider>" block for the Login and Signup views. It also shows the terms notice.
  - `PasswordStrengthMeter.vue` is an advisory strength bar and never blocks submission.
  - `TermsAcceptanceCheckbox.vue` is an unticked Terms checkbox shared by signup and password reset.
  - `LinkTokenConfirmCard.vue` is the shared "the link in your email is the credential" card. It reads and scrubs the URL fragment and spends the token only on a button press, so a mail scanner prefetching the URL can't spend it.
- **Privacy-page contributions**: `AccountPrivacyItem.vue` goes into the `privacy-sections` slot and `AccountStorageRows.vue` into the `privacy-storage` slot. They describe account deletion and the session and OAuth storage keys.

## How it connects

- **`src/modules/account/`**: the components belong to this module. The profile components read the profile that the page has already loaded and call the account's stores, such as the profile store and `useReauthStore().reauth()`. `ProfileExportData.vue` points to the `AccountExportDownload.vue` view. `PasswordStrengthMeter.vue` scores through `usePasswordStrength`.
- **`src/infrastructure/`**: the banners and dialogs depend on server-supplied state, such as `abilities` from `GET /account` and the idle timestamps. `ProfileConnectedAccounts.vue` relies on the interceptor's step-up prompt for sensitive actions. The shared confirmation dialog used by `ProfileDeleteAccount.vue` and the privacy slots are also shell-level facilities. The evidence doesn't say exactly which files in `src/infrastructure/` provide them.

## Where to start

- `ReauthDialog.vue`: it shows how the step-up flow works, which several profile panels depend on.
- `ProfileTwoFactor.vue`: with `TwoFactorEnroll.vue`, it shows the typical profile-panel pattern of a store-backed card whose mutations go through a shared code prompt.
=======
This module holds the Vue components for the `account` module's user-facing features. They cover sign-in and sign-up helpers, the profile page panels, two-factor setup, step-up re-authentication, session-timeout prompts, and the account's contributions to the privacy page. The views in `src/modules/account/views/` compose these components into pages. The app shell or layout mounts some of them directly.

## Key parts

- **Profile page panels** (`Profile*.vue`)
  - `ProfileAbout` shows the account's role, dates, accepted Terms version and analytics consent.
  - `ProfileAvatar` uploads or removes the profile picture.
  - `ProfilePasswordChange` is a collapsible form that checks the current password.
  - `ProfilePermissions` is a read-only list of what the account may do. The server re-checks every write.
  - `ProfileSessions` lists device sessions, revokes them, and offers "logout everywhere".
  - `ProfileConnectedAccounts` lists linked OAuth providers and lets the user connect or remove them.
  - `ProfileExportData` requests a GDPR export and shows its status. The data arrives by emailed link.
  - `ProfileDeleteAccount` locks the account and schedules its erasure after a confirmation dialog.
- **Two-factor** (`ProfileTwoFactor`, `TwoFactorEnroll`, `TwoFactorBackupCodes`)
  - `ProfileTwoFactor` manages armed methods and the backup-code count. Each change needs a code from an existing factor.
  - `TwoFactorEnroll` arms one method. It branches on the setup's `delivers` flag, not on the method name.
  - `TwoFactorBackupCodes` is the blocking, show-once screen for backup codes.
- **Sign-in and sign-up helpers**
  - `OAuthButtons` shows one "Continue with <provider>" button per enabled provider, plus a notice linking to the terms and privacy pages. It is used by the Login and Signup views.
  - `TermsAcceptanceCheckbox` is an unticked terms checkbox shared by signup and password reset.
  - `PasswordStrengthMeter` is an advisory-only strength bar that never blocks submission.
  - `LinkTokenConfirmCard` is a shared card for pages where the emailed link is the credential. It reads the `#token=` fragment, and the user must press a button to spend the token, so mail scanners can't use it.
- **Global overlays and banners**
  - `ReauthDialog` and `IdleSessionDialog` are mounted once by `LayoutDefault.vue`. `ReauthDialog` handles step-up re-authentication with a password or mailed code, plus an OTP when the challenge requires one. `IdleSessionDialog` is the staff idle-timeout prompt, driven by the server's numbers.
  - `AppVerificationBanner` and `AppStaffEnrollmentBanner` are mounted in the app shell. The first asks an unverified user to confirm their email and can resend the verification email. The second tells staff to set up an authenticator app. It relies on the server's `secondFactorRequired` flag.
- **Privacy page contributions**
  - `AccountPrivacyItem` is contributed to the `privacy-sections` slot and `AccountStorageRows` to the `privacy-storage` slot. A build without `account` shows neither.

## How it connects

- **`src/modules/account/views/`**: The views are the pages that host these components. For example, `ProfileExportData` points users to the `AccountExportDownload.vue` view, and `OAuthButtons` serves the Login and Signup views.
- **`src/modules/account/`**: The components work with the module's stores, such as the profile, session and reauth stores, and its composables like `usePasswordStrength`. The module also contributes the privacy components to the `privacy-sections` and `privacy-storage` slots.
- **`src/infrastructure/utils/`**: This is listed as a dependency of the module. The component descriptions don't say which utilities are used, so check the imports before relying on specifics.
- **App shell**: `LayoutDefault.vue` and the app shell mount the dialogs and banners, so they appear on every page.

## Where to start

- `ProfileTwoFactor.vue`, with `TwoFactorEnroll.vue`: these show the module's main pattern. A panel reads from a store, sensitive actions go through the shared code-prompt and reauth flow, and the server stays the real gatekeeper.
- `ReauthDialog.vue`: this shows how step-up authentication works across the app. Several profile panels depend on it, directly or through the interceptor's prompt.
>>>>>>> core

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
<<<<<<< HEAD
- `src/modules/account/components/AccountPrivacyItem.vue` — A small Vue single-file component that supplies the account-deletion entry for the red box on the privacy page. It describes account deletion, which waits out a grace period before becoming final. It is contributed to the `privacy-sections` slot as one list item, so a build without the `account` module shows none of it. It holds a description of the text to write, not the final legal text.
- `src/modules/account/components/AccountStorageRows.vue` — A Vue single-file component that renders the account module's cookies-and-storage rows as one `<tbody>`. It covers what keeps a visitor signed in (`session`, `isAuth`, `rememberMe`, the device marker) and the OAuth hand-off keys. It is contributed to the `privacy-storage` slot, so a build without the `account` module lists none of these rows.
- `src/modules/account/components/AppStaffEnrollmentBanner.vue` — A warning banner, mounted in the app shell so it appears on every page, that tells a signed-in staff user they must set up an authenticator app (second factor). Until one is armed, the staff role grants nothing and the staff menu is absent, so the banner explains why and links to the profile page. It keys on the server's own answer (`secondFactorRequired` from the `abilities` of `GET /account`), not on a role name.
- `src/modules/account/components/AppVerificationBanner.vue` — A shell-level warning banner asking signed-in visitors with an unverified email to confirm it. It is mounted so it shows on every page, because checkout rejects unverified addresses (`EMAIL_NOT_VERIFIED`) and warning users only at checkout is too late. Its one action is re-sending the verification email.
- `src/modules/account/components/IdleSessionDialog.vue` — The "still there?" prompt for the staff idle timeout. It is mounted once by `LayoutDefault.vue` and counts down from the server's numbers (`idle.endsAt` and `lifetimeEndsAt`). It opens two minutes before the session would end, whichever limit comes first, so someone who is reading rather than acting is warned instead of dropped (WCAG 2.2.1). The server enforces both limits regardless; this dialog is a courtesy.
- `src/modules/account/components/LinkTokenConfirmCard.vue` — Shared card for "the link in your email is the credential" pages. It shows one token field, prefilled from the URL fragment, plus a submit button and an in-place error. The owning page supplies wording, `data-test` hooks, the store call that spends the token, and the success route. This component handles the rest: reading and scrubbing the fragment, validation, the success toast and the redirect. Submission is a button press, not an auto-fire on mount, so a mail scanner prefetching the URL can't spend the token.
- `src/modules/account/components/OAuthButtons.vue` — The shared "Continue with <provider>" block used by the Login and Signup views. It renders a divider, one button per enabled OAuth provider, and a notice linking to the terms and privacy pages. A first sign-in with a provider creates the account, so this notice is where the visitor is shown the terms (the backend records acceptance when it creates the account). It renders nothing when no provider is enabled.
- `src/modules/account/components/PasswordStrengthMeter.vue` — A live, advisory-only password strength bar. It takes a `password` string, scores it through `usePasswordStrength`, and shows a coloured Vuetify progress bar with a translated label. It renders nothing for an empty password and never blocks submission, because the schema and the server's own checks are the actual gate. The breach warning is a separate component and is not duplicated here.
- `src/modules/account/components/ProfileAbout.vue` — A read-only "About" card on the account profile page. It shows what the account is: its role, creation and verification dates, the accepted Terms (version and date), and the statistics (analytics) consent answer. It reads the profile that the page has already loaded and renders nothing when there is no profile.
- `src/modules/account/components/ProfileAvatar.vue` — The profile picture panel on the account page. It has a file picker that uploads as soon as a file is chosen (there is no separate save step, because the picture is not part of the details form below it) and a button to remove the current picture. Upload and remove act on the same single picture, so they share one error surface.
- `src/modules/account/components/ProfileConnectedAccounts.vue` — Vue SFC panel on the profile page that lists the OAuth sign-in providers (e.g. Google, GitHub) linked to the current account. It lets the user remove a link after a confirmation and connect providers that the deployment offers but the account hasn't linked yet. The panel never asks for a password. Sensitive actions rely on the server's shared step-up challenge, which the interceptor's prompt handles.
- `src/modules/account/components/ProfileDeleteAccount.vue` — A self-contained card with a single "delete account" button for the profile page. Clicking it opens the shared confirmation dialog. If the visitor confirms, it asks the profile store to lock the account and schedule its erasure. On success it ends the local session, sends the visitor Home, and shows a toast with the erasure date. On failure it shows an inline error next to the button instead of a toast.
- `src/modules/account/components/ProfileExportData.vue` — A profile-page card that lets a user request a GDPR export of their own data. The API builds the export in the background and emails a link to a download page (`src/modules/account/views/AccountExportDownload.vue`). The card shows the export's current status: building, ready until a date, or failed. The status is read on load, so a reload or another device shows the same state.
- `src/modules/account/components/ProfilePasswordChange.vue` — A collapsible "change password" form for the profile page. The visitor proves their current password and sets a new one directly, with no email round-trip (unlike the reset flow). It is collapsed behind a toggle so the profile page does not open with three forms visible at once.
- `src/modules/account/components/ProfilePermissions.vue` — A read-only card for the profile page that lists what the current account may do, one line per subject, based on the rule sets the server published to the session. It grants nothing (the server re-checks every write). It also shows a warning when a staff role is still waiting for an authenticator app (second factor).
- `src/modules/account/components/ProfileSessions.vue` — Device-sessions panel for the account profile. It lists the visitor's live sign-ins as sessions, lets them revoke each one individually, and offers a "logout everywhere" button. Revoking the current session counts as a logout on the API side, so the component navigates away afterwards.
- `src/modules/account/components/ProfileTwoFactor.vue` — The account's two-factor authentication panel. It lists armed 2FA methods (each removable; an armed one also replaceable), shows methods that could still be added, and shows the backup-codes count. Every mutation requires a code from an existing factor, collected through one shared code-prompt dialog, on top of the fresh-auth the route already demands (handled by `ReauthDialog.vue` before these calls are reached).
- `src/modules/account/components/ReauthDialog.vue` — Step-up re-authentication dialog, mounted once by `LayoutDefault.vue` beside `<DialogHost />`. It asks the server which method this account can use, then shows either a password field or, for a passwordless account, a "send code" button plus a field for the mailed code. When the server's challenge demands a second factor (`details.methods` includes `otp`), an extra field is shown and its code is sent in the same call. On submit it calls `useReauthStore().reauth()` itself. A wrong answer keeps the dialog open for another try.
- `src/modules/account/components/TermsAcceptanceCheckbox.vue` — An unticked "I accept the Terms and have read the privacy notice" checkbox. It is shared by the signup page and the password-reset page. The password-reset page asks for it when the account holds no Terms record, such as the setup page of a staff-created account. The holder's own tick is the record, so the component never pre-ticks it.
- `src/modules/account/components/TwoFactorBackupCodes.vue` — The one-time backup-codes screen for two-factor enrolment. It is shown once, right after a method is armed on an account that had no backup codes. The codes are never retrievable again, so the screen blocks until the user confirms they saved them. The user can copy the codes or download them as a text file.
- `src/modules/account/components/TwoFactorEnroll.vue` — Enrollment card for arming one two-factor method. On mount it starts a setup (unless the parent already supplies one), then renders either a device-method half (QR code plus manual-entry secret) or a delivered-method half (a "code sent to…" message, expiry countdown and resend button), with a code field and confirm/cancel actions. It is method-agnostic: it branches only on `setup.delivers`, never on the `method` string.
=======
- `src/modules/account/components/AccountPrivacyItem.vue` — A small Vue single-file component that adds the account-deletion entry to the red box on the privacy page. Deletion waits out a grace period before it becomes final. The component is contributed to the `privacy-sections` slot as one list item, so a build without the `account` module shows none of it. It holds only a description of the text the operator must write, not the final legal text.
- `src/modules/account/components/AccountStorageRows.vue` — A Vue single-file component that renders the account module's cookies-and-storage rows as a single `<tbody>`. It covers what keeps a visitor signed in (`session`, `isAuth`, `rememberMe`, the device marker) and the OAuth hand-off keys. The module contributes it to the `privacy-storage` slot, so a build without `account` lists none of these rows.
- `src/modules/account/components/AppStaffEnrollmentBanner.vue` — A warning banner, mounted in the app shell so it appears on every page, that tells a signed-in staff member they must set up an authenticator app. Until one is armed, the staff role grants nothing and the staff menu is absent, so the banner explains why and links to the profile page. It relies on the server's `secondFactorRequired` flag (from `abilities` on `GET /account`), not on role names.
- `src/modules/account/components/AppVerificationBanner.vue` — A warning banner, mounted in the app shell so it appears on every page, that tells a signed-in visitor with an unverified email to confirm it. It exists because checkout rejects unverified addresses (`EMAIL_NOT_VERIFIED`), and the warning should reach the visitor before they hit that error. It offers one action: resend the verification email.
- `src/modules/account/components/IdleSessionDialog.vue` — The "still there?" prompt for the staff idle timeout. It is mounted once by `LayoutDefault.vue` and counts down from the server's own numbers (`idle` and `lifetimeEndsAt`). It opens two minutes before the session would end, so a person who is reading rather than acting is asked instead of dropped (WCAG 2.2.1). The server enforces both limits regardless; this dialog is the courtesy layer.
- `src/modules/account/components/LinkTokenConfirmCard.vue` — A shared card for "the link in your email is the credential" pages. It shows one token field prefilled from the URL `#token=` fragment, plus a submit button and an in-place error. The owning page supplies its wording, `data-test` hooks, the store call that spends the token, and the success route. The card handles the rest: reading and scrubbing the fragment, validation, the success toast and the redirect. Submission is deliberately a button press rather than an auto-fire on mount, so a mail scanner prefetching the URL cannot spend the token.
- `src/modules/account/components/OAuthButtons.vue` — The shared "Continue with <provider>" block used by the Login and Signup views. It renders a divider, one button per enabled OAuth provider, and a notice linking to the terms and privacy pages. A first sign-in with a provider creates the account, so the notice is where the visitor is shown the terms. The backend stamps the acceptance when it creates the account. The component renders nothing when no provider is enabled.
- `src/modules/account/components/PasswordStrengthMeter.vue` — A live, advisory-only strength bar for a password field. It scores the password via `usePasswordStrength` and shows a colored progress bar plus a translated label. It renders nothing for an empty password and never blocks submission; the schema and server-side checks are the real gate. The breach warning is a separate component and is not handled here.
- `src/modules/account/components/ProfileAbout.vue` — A read-only "About" card on the account profile page. It shows what the account is: its role, creation and verification dates, the Terms version and date it accepted, and its statistics (analytics) consent answer. It reads the profile the page has already loaded and renders nothing while there is no profile.
- `src/modules/account/components/ProfileAvatar.vue` — The profile picture panel of the account profile page. It offers an image picker that uploads immediately on selection (no separate save step, since the picture is not part of the details form) and a button to remove the current picture. Upload and remove share a single blocking-error display next to the picker.
- `src/modules/account/components/ProfileConnectedAccounts.vue` — Connected-accounts panel for the profile page. It lists the OAuth sign-in providers (e.g. Google, GitHub) linked to the current account, lets the user remove each one after a confirmation, and offers "connect" buttons for offered providers not yet linked. It never asks for a password itself: sensitive actions answer a stale session with the shared step-up challenge, which the interceptor's prompt handles.
- `src/modules/account/components/ProfileDeleteAccount.vue` — A self-contained card on the profile page with a single "delete account" button. Clicking it opens the app's shared confirmation dialog. If the visitor accepts, it asks the profile store to lock the account and schedule its erasure. On success it sends the visitor Home and shows a toast with the erasure date. On failure it shows an inline error next to the button instead of a toast.
- `src/modules/account/components/ProfileExportData.vue` — A card on the profile page that lets a user request a GDPR export of their own data. The component does not receive the data. The API builds it in the background and emails a link to a download page (`src/modules/account/views/AccountExportDownload.vue`). The card shows the export's current status: building, ready until a date, or failed. It reads the status on load, so a reload or another device shows the same state.
- `src/modules/account/components/ProfilePasswordChange.vue` — A collapsible "change password" form for the profile page. It proves identity with the current password (no email round-trip, unlike the reset flow) and sits behind a toggle button so the profile page doesn't open with three forms visible at once.
- `src/modules/account/components/ProfilePermissions.vue` — A read-only card on the profile page that lists what the current account may do, one line per subject. It reads the rules the server published into the session store. It grants nothing, and the server re-checks every write.
- `src/modules/account/components/ProfileSessions.vue` — Device-sessions panel for the account profile. It lists the visitor's live sign-ins as sessions, lets them revoke each one individually, and offers a "logout everywhere" button. Revoking the current session is allowed (the API treats it as a logout), so the component navigates away afterwards.
- `src/modules/account/components/ProfileTwoFactor.vue` — The account's two-factor authentication panel. It lists armed 2FA methods (each removable; an armed one can also be replaced), the methods that could still be added, and the backup-codes count. Every mutation requires a code from an existing factor, collected through one shared code-prompt dialog, on top of the fresh-auth the route already demands (handled by a reauth dialog before these calls are reached).
- `src/modules/account/components/ReauthDialog.vue` — Step-up re-authentication dialog, mounted once by `LayoutDefault.vue` beside `<DialogHost />`. It asks the server which method the account can use, then shows the matching form: a password field, or, for a passwordless account, a "send code" button plus a field for the mailed code. When the server's challenge demands a second factor, it adds an OTP field and sends it in the same call as the first proof. It submits through `useReauthStore().reauth()` itself and stays open after a wrong answer.
- `src/modules/account/components/TermsAcceptanceCheckbox.vue` — An unticked "I accept the Terms and have read the privacy notice" checkbox, shared by the signup page and the password-reset page. The password-reset page asks for it when the account has no Terms record, for example the setup page of a staff-created account. The holder's own tick is the record, so the component never pre-ticks it.
- `src/modules/account/components/TwoFactorBackupCodes.vue` — The one-time backup-codes screen for two-factor enrolment. It is shown once, right after a method is armed on an account that had no backup codes. The codes are never retrievable again, so the screen is blocking: the visitor must tick a "saved" checkbox before they can continue. Codes can be copied or downloaded as a text file.
- `src/modules/account/components/TwoFactorEnroll.vue` — Enrollment card for arming one two-factor method. On mount it starts the setup (unless the parent already supplies one), then renders either a device-method half (QR code plus manual-entry secret) or a delivered-method half ("code sent to…", expiry countdown, resend button), plus a code field and Cancel/Confirm actions. It never branches on the method string, only on the setup's `delivers` flag.
>>>>>>> core

---
[[target-repo_INDEX|← target-repo index]]
