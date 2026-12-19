---
source: src/modules/users/views/UserTarget.vue
source_sha256: be64603dc7b69001e6ad635e2010e43cdaa74dadd3b0a42435406ff075eadb90
context_sha256: 93e8396344780f5a7e9ca46773fa6a91528de84de3dbe7b4fdb19b0b4f3051f1
generated_at: 2026-12-19T11:53:50.953776+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/views/UserTarget.vue

## Purpose
Read-only user detail page. It loads one user by route `id` and shows the user's identity, role, status and timestamps. It also offers a shortcut dialog for changing role or active status without opening the full edit form. Controls are driven by the row's server-provided `actions` (key and rank for this caller on this account). There is deliberately no staff control for a user's password or second factor.

## Key elements
- **Named script block**: `export default { name: 'UserTargetPage' }` gives the SFC a stable name for devtools and `<KeepAlive>`. It sits alongside `<script setup>`.
- **`id` prop**: optional route user id.
- **`watchUser(() => id, { onError: onMissingRecord })`**: selects and refetches the user whenever the id changes. A 404 or 403 sends the visitor to the Error page through `useMissingRecord`.
- **`currentUser`**: the displayed user, taken from the users store with `storeToRefs`.
- **`useUserSummary(...)`**: provides `heroTitle`, `heroDescription`, `userRole` and `userStatus`.
- **`auditLogTo`**: a computed link to the `AuditLog` route, filtered by `target: currentUser.id`. It comes from `linkIfRouted`, so it is `undefined`, which hides the History button, when the build has no `admin` module. The `session.can('read', 'AuditLog')` check is a separate gate for the same button.
- **`handleManageAccess`**:
  - It opens `UserAccessDialog` for the current user through `requestAccessChange`.
  - If the dialog is confirmed, it calls `applyAccessChange(target.id, result)`.
  - On success it shows a toast (`user-target-page.success-access-update`).
  - On failure it calls `reportAccessError`, which shows the error inline instead of as a toast.
- **`useBlockingError()`**: supplies `accessError`, `reportAccessError` and `clearAccessError` for the inline error state.
- **`analyticsConsentText`**: a computed string with the consent answer plus its date when one exists. It is `undefined` when the user has never answered, which hides the tile.
- **`asideFields`**: `DetailFieldRow[]` with the created-at and updated-at rows for the aside card.
- **Template**:
  - `ItemDetailLayout` (accent `secondary`) has `hero`, `stats` and main slots.
  - The hero is `ItemDetailHero`, with the user's image and thumbnail.
  - The stats are three `CardMaterialStat` tiles: email, role and active status.
  - A `CardDetail` "details" grid of `ItemDetailField` rows shows id, username, email, role chip, status chip, updated-at, verified, locale and erases-on (`purgeAt`). It continues with a two-factor field (`twoFactorEnabledAt`); the rest of the template is not covered here.
  - `data-test` hooks include `user-verified`, `user-locale` and `user-erases-on`.

## Relationships
- **`src/modules/users/store.ts` (`useUsersStore`)**: supplies `watchUser`, `currentUser` and `applyAccessChange`.
- **`src/modules/users/composables/use-user-access-dialog.ts`**: supplies the dialog's open state, target, picker options, and `request`, `confirm` and `cancel`. The page awaits `request()` in `handleManageAccess`.
- **`src/modules/users/composables/use-user-summary.ts`**: derives the hero text and the role and status labels. The page passes it a page-title translation key.
- **`src/modules/users/components/UserAccessDialog.vue`**: the role and active-status dialog. It is imported here and driven by the access-dialog composable.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor. No direct use appears in the visible portion of the file.
- **Tests**: `src/modules/users/tests/user-target-view.spec.ts` and `src/modules/users/tests/user-view.spec.ts` are listed as related specs.
- **Other imports**: the session store provides the permission check, `useNotificationsStore` (`@guebbit/vue-toolkit`) provides toasts, `useMissingRecord` and `useBlockingError` are shared helpers, and shared UI components come from `@/ui`.

## Notes
- The "verified" field renders only when `currentUser.updatedAt` exists. The list's partial row has no `updatedAt`, and without this guard a verified user would flash "Not verified".
- `analyticsConsentAt` also changes on a refusal, so it is shown as the date of the answer, not as an "agreed on" date.
- `i18n.te` is called inside an arrow function and never destructured, because it is an unbound method.
- Edit and access buttons are gated by the row's `actions`, not by session rules. Only the History button uses `session.can`.
- `UserAccessDialog` should send only the fields that changed. An unchanged `role` must never reach the role endpoint.
