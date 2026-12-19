---
source: src/modules/account/stores/profile.ts
source_sha256: e25b373a4a1cebf0c18cfce16f0088520d8449d86f681bdf90a6ef1d74be83d8
context_sha256: 4fc8b83037e1cefe781d1df4f2120269f89ab60662d4a613c77486ba13b0276d
<<<<<<< HEAD
generated_at: 2026-12-14T10:17:07.882652+00:00
=======
generated_at: 2026-12-19T06:13:08.049367+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/profile.ts

## Purpose
<<<<<<< HEAD
Pinia store (`useAccountProfileStore`, id `account-profile`) that holds the visitor's own full editable `Account` record and every operation on it. These include fetch and update, avatar upload and removal, live password change, email verification and change, account deletion, and data export. All of them reuse the shared `selectedIdentifier`/`fetchTarget`/`updateTarget` primitives from `useStructureRestApi` (`@guebbit/vue-toolkit`) instead of duplicating request and cache logic. It is deliberately separate from the session store, which keeps only the minimal viewer projection that the shell and route guards need.

## Key elements
- **`useAccountProfileStore`**: the exported store, written in Composition API form.
- **`updateLoadingKey`**: picks the loading/mutation key for `updateProfile`. The keys are `['avatar-upload']` when a file is passed, `['avatar-remove']` when `imageUrl` is `null`, and `['save']` otherwise.
- **`useStructureRestApi` slice**: `selectedRecord` is renamed `profile`. The store also uses `selectedIdentifier`, `loading`, `isLoading`, `fetchAny`, `fetchTarget`, `updateTarget` and `resetAll` (aliased `resetRecord`). It is configured with `resourceKey: 'account-profile'` and the shared `queryClient`.
- **`resetAll`**: resets the cached record and clears the account's analytics-consent choice (`setAccountChoice(undefined)`), so the banner goes back to following the guest cookie.
- **`publishViewer(user, answer?)`**: pushes `id`, `email`, `role`, `imageUrl` and `verified` (derived from `verifiedAt`) into the session store through `setViewer`. When an `answer` is given, it also passes `abilities` and calls `credential.applyActivity(activity)`.
- **`fetchProfile(forced?, known?)`**:
  - Loads the profile through `apiGetAccount`, or adopts an already-answered `AccountView` passed as `known`, so a sign-in needs no extra `GET /account`.
  - Drops a late answer if the signed-in viewer changed while the request was in flight.
  - Strips `abilities` and `activity` from the cached record.
  - Sets `selectedIdentifier`.
  - Applies the account's analytics consent to the observability store (Umami and Faro).
  - Publishes the viewer.
  - Afterwards runs `syncGuestAnalyticsConsent(payload)` and resolves with the payload.
- **`guestConsentSyncSettled`**: a ref that is set before the guest-consent sync's own `PATCH`, so a later fetch can't retry it and loop.
- **`refetchProfile`, `withFreshProfile`, `refetchProfileIfSignedIn`**: helpers that force a reload after a write. The last one only reloads when the session's `isAuth` is true.
- **`ProfileWrite` / `optimisticPatch`**: the write payload type, which allows `null` to clear `imageUrl`, `locale`, `phone` and `website`. `optimisticPatch` builds the local cache patch with those `null` fields removed.
- **Imported API calls**: account get, update (including multipart), delete request, restore, email change, confirm, undo, cancel and resend, password change, and export request, get and download. These are imported from `@api`. The rest of the file is not shown here.

## Relationships
- **`src/modules/account/stores/credential.ts`**: `useCredentialStore` supplies `applyActivity`, which stores the idle clock carried by a profile answer.
- **`src/modules/account/stores/auth.ts`**: the doc comment says starting and ending a session belong there (`useAccountAuthStore`), not here. A sign-in can hand its `AccountView` to `fetchProfile` as `known`.
- The session store (from `@/infrastructure`) receives the viewer projection and the abilities through `setViewer`. The observability and analytics-consent stores are updated by `fetchProfile` on every load.
- The doc comment names a sessions store and the `addresses` module's `useAddressesStore` as owning the device-session list and the address book.
- Whether the profile components, `deletion-restore.ts`, `oauth-links.ts`, `two-factor.ts` and `use-post-login-redirect.ts` call this store is not visible in the portion shown.

## Notes
- `fetchProfile` runs `syncGuestAnalyticsConsent` outside `fetchTarget`'s own callback on purpose. That sync may call `updateProfile`, which calls `fetchProfile` again, and nesting it would re-enter the loading state before it settles.
- Other `/account` actions drop the ETag held for the record, so `withFreshProfile` refetches first. Otherwise the consent `PATCH` would go out without `If-Match`.
- Avatar removal sends `null` rather than `''` because the contract has `minLength: 1`.
- A `PUT` must never send `abilities` or `activity` back, which is why they are stripped from the cached record.
=======
Pinia store (`useAccountProfileStore`, id `account-profile`) for the visitor's own editable account record. It wraps the toolkit's `useStructureRestApi` and funnels every operation on that record through the shared `selectedIdentifier`, `fetchTarget` and `updateTarget` primitives. Those operations are fetch/update, avatar upload and removal, password change, email verification and change, account deletion and data export. It is separate from the session store. The session store holds only the minimal viewer projection, and this store holds the whole `Account`.

## Key elements
- **`useAccountProfileStore`**: the only export, defined in Composition API form.
- **`profile`**: the toolkit's `selectedRecord`, renamed. Only one record is ever held.
- **`resetAll`**: resets the cached record and clears the account's analytics-consent choice with `setAccountChoice(undefined)`.
- **`publishViewer(user, answer?)`**: copies `id`, `email`, `role`, `imageUrl` and `verified` (derived from `verifiedAt`) into the session store through `session.setViewer`. When `answer` is given, it also passes `abilities` and calls `credential.applyActivity(activity)`.
- **`fetchProfile(forced?, known?)`**:
  - Loads `GET /account`, or adopts an `AccountView` that a sign-in already returned.
  - Strips `abilities` and `activity` from the cached payload, because a `PUT` must never send them back.
  - Sets `selectedIdentifier`.
  - Applies the account's analytics consent to the Umami and Faro trackers.
  - Calls `publishViewer`.
  - Drops a late answer if the signed-in viewer changed while the request was in flight.
  - Afterwards calls `syncGuestAnalyticsConsent`.
- **`guestConsentSyncSettled`**: a ref set before the sync's own `PATCH`, so a later fetch can't retry it.
- **`refetchProfile`, `withFreshProfile`, `refetchProfileIfSignedIn`**: helpers that force a reload after a write. The last one is a no-op when signed out.
- **`updateLoadingKey`**: picks the loading/mutation bucket `['avatar-upload']`, `['avatar-remove']` or `['save']`.
- **`ProfileWrite` type and `optimisticPatch`**: the shape of a profile write, which allows `null` to clear `imageUrl`, `locale`, `phone` and `website`. `optimisticPatch` builds the local cache patch from the sent fields, minus any that carry `null`.

The rest of the file is not covered here. It imports the API functions for update, multipart update, email change, password change, deletion, restore and export, plus `omitNulls` and `uploadThenClear`.

## Relationships
- **`src/modules/account/stores/credential.ts`**: `useCredentialStore` receives the idle-clock activity from profile answers through `applyActivity`, and also handles the session's end.
- **`src/modules/account/stores/auth.ts`**: named in the file as the owner of establishing and ending a session, which this store deliberately does not do. A sign-in can pass its `AccountView` into `fetchProfile` to avoid a second request.
- The Profile* components, `index.ts` and the tests are neighbors in the graph. This part of the file shows no direct interaction with them.

## Notes
- `fetchProfile` calls `syncGuestAnalyticsConsent` outside the `fetchTarget` callback on purpose. That function may call `updateProfile`, which calls `fetchProfile` again, and nesting the two would re-enter `fetchTarget`'s own loading state.
- Write wrappers refetch the profile because an `/account` sub-action drops the stored ETag, and the following consent `PATCH` would otherwise go out without `If-Match`.
- Removing the avatar sends `imageUrl: null`, because the contract's `minLength: 1` rejects `''`.
- The device-session list and the address book are intentionally not in this store.
>>>>>>> core
