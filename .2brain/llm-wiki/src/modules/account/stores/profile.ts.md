---
source: src/modules/account/stores/profile.ts
generated_at: 2026-12-19T11:10:50.597018+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/profile.ts

## Purpose
Pinia store (`useAccountProfileStore`, id `account-profile`) for the visitor's own editable account record. It wraps the toolkit's `useStructureRestApi` and handles fetch and update. It also handles avatar upload and removal, password change, email verification and change, account deletion and restore, and data export. Every action reuses the shared `selectedIdentifier`/`fetchTarget`/`updateTarget` primitives instead of repeating request and cache logic.

The store holds the full `Account`. The session store holds only the minimal viewer projection (`id`, `email`, `role`, `imageUrl`, `verified`) that the shell and guards need.

## Key elements
- **`useAccountProfileStore`**: the exported store. It renames the toolkit's `selectedRecord` to `profile` and uses `resourceKey: 'account-profile'` with the shared `queryClient`.
- **`updateLoadingKey`** (module-private): picks the loading/mutation bucket for an update. It returns `['avatar-upload']` when a file is passed, `['avatar-remove']` when `imageUrl` is `null`, and `['save']` otherwise.
- **`resetAll`**: resets the cached record and clears the account's analytics-consent choice with `setAccountChoice(undefined)`.
- **`publishViewer(user, answer?)`**: pushes the viewer (`id`, `email`, `role`, `imageUrl`, `verified` derived from `verifiedAt`) and the `abilities` into the session store. When `answer` is given, it also applies `activity` to the credential store.
- **`fetchProfile(forced?, known?)`**: loads the profile through `fetchTarget`.
  - It can adopt an `AccountView` that a sign-in already returned, which skips `GET /account`.
  - It strips `abilities` and `activity` from the cached record.
  - It sets `selectedIdentifier`.
  - It updates the observability consent (Umami and Faro) and the analytics-consent store.
  - It calls `publishViewer`.
  - It then runs `syncGuestAnalyticsConsent` outside the `fetchTarget` callback.
- **`guestConsentSyncSettled`**: a ref that is set before the sync's `PATCH` so the sync cannot loop.
- **`refetchProfile`**, **`withFreshProfile(answer)`**, **`refetchProfileIfSignedIn`**: helpers for forced refetches after writes. The last one does nothing when the user is signed out.
- **`ProfileWrite`** type and **`optimisticPatch`**: the shape of a profile write (where the wire accepts `null`) and the patch merged into the local cache, with `null` fields removed.
- The imported API functions cover account get/update (JSON and multipart), delete/restore, email change (request, confirm, undo, resend, cancel), email verification, password change, and export (request, get, download). The visible part of the file doesn't show how they are wired into actions.

## Relationships
- **`@api`**: all HTTP calls go through the aliased API functions.
- **Profile components, `index.ts`, and the other stores and tests listed as graph neighbors**: they depend on this store through the dependency graph. The visible part of the file shows no direct interaction with them.
- **`stores/credential.ts`**: its store receives the idle-clock data from a profile answer through `applyActivity`.
- **`stores/auth.ts`**: the doc comment says it owns establishing and ending a session, not this store.

## Notes
- A late `GET /account` answer is dropped if the signed-in viewer's id changed while the request was in flight. This check doesn't apply to a `known` view.
- `syncGuestAnalyticsConsent` may call `updateProfile`, which calls back into `fetchProfile`. It is therefore deliberately run after `fetchTarget` settles, to avoid re-entering its loading state.
- Sub-actions under `/account` drop the stored ETag for the record, so write wrappers refetch the profile (`withFreshProfile`) to keep the following consent `PATCH` from going out without `If-Match`.
- Avatar removal sends `imageUrl: null`, because the contract's `minLength: 1` refuses `''`.
- Device sessions and the address book are deliberately not in this store.
- Outside the graph neighbors, the file also depends on the session store (`@/infrastructure/session.ts`, written through `setViewer`), the analytics-consent and observability stores, the shared `queryClient`, and the form helpers `omitNulls` and `uploadThenClear`.
