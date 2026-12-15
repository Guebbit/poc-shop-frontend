---
source: src/modules/users/views/UserTarget.vue
generated_at: 2026-12-14T13:11:40.116291+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/views/UserTarget.vue

## Purpose
Read-only user detail page. It loads one user by route `id` and shows their identity fields, role, status and timestamps. It also offers a "Manage access" shortcut (`UserAccessDialog`) for changing role or active status without opening the full edit form. Controls are driven by the row's server-provided `actions` for the current caller. There is deliberately no staff control for a user's password or second factor.

## Key elements
- **Component name block**: a plain `<script>` block exports `name: 'UserTargetPage'`, giving the SFC a stable name for devtools and `<KeepAlive>`.
- **`id` prop** (optional string): the route user id.
- **`watchUser(() => id, { onError: onMissingRecord })`**: selects and refetches the user whenever the id changes. A 404 or 403 goes to the Error page via `useMissingRecord()`.
- **`currentUser`**: taken from `storeToRefs(useUsersStore())`.
- **`useUserSummary(...)`**: supplies `heroTitle`, `heroDescription`, `userRole` and `userStatus`.
- **`auditLogTo`**: a computed link to the `AuditLog` route, built with `linkIfRouted` and filtered by `target: currentUser.id`. It is `undefined` when the build has no `admin` route, which hides the history button. The button is also gated by `session.can('read', 'AuditLog')`.
- **`useUserAccessDialog()`**: provides the dialog's open state, target, options and the `request`, `confirm` and `cancel` functions.
- **`handleManageAccess`**: opens the dialog for the loaded user, passing `id`, `name`, `role`, `active` and `actions`. On confirmation it calls `applyAccessChange(target.id, result)`. On success it shows a toast (`user-target-page.success-access-update`).
- **`useBlockingError()`** (`accessError`, `reportAccessError`, `clearAccessError`): a failed access change is shown inline, not as a toast.
- **`analyticsConsentText`**: computed. It returns `undefined` if the user never answered. Otherwise it returns "yes" or "no", with the answer date when `analyticsConsentAt` is set.
- **`asideFields`**: computed `DetailFieldRow[]` of created and updated timestamps, formatted with `formatDateTime`.
- **Template**:
  - `ItemDetailLayout` (accent `secondary`) with an `ItemDetailHero` slot (image, id eyebrow).
  - A stats slot with three `CardMaterialStat` tiles (email, role, active).
  - A `CardDetail` of `ItemDetailField`s: id, username, email, role and status chips, updated at.
  - Conditional fields: verified, locale, erases-on (`purgeAt`) and two-factor (`twoFactorEnabledAt`).

## Relationships
- `src/modules/users/store.ts`: `useUsersStore` provides `watchUser`, `currentUser` and `applyAccessChange`.
- `src/modules/users/composables/use-user-summary.ts`: derives the hero and chip labels. This page passes the `'user-target-page.page-title'` i18n key.
- `src/modules/users/composables/use-user-access-dialog.ts` and `src/modules/users/components/UserAccessDialog.vue`: the dialog's state and promise-based `request()` flow, and the dialog UI it drives. The dialog's own notes cover why an unchanged `role` must not be sent.
- `src/infrastructure/utils/logger.ts`: a graph neighbor, but nothing in the visible portion of the file uses it.
- `src/modules/users/tests/user-target-view.spec.ts` and `src/modules/users/tests/user-view.spec.ts`: related specs.
- Shared infrastructure outside the neighbor list: `useSessionStore`, `useBlockingError`, `useMissingRecord`, `formatters`, `languageLabel`, `linkIfRouted`, and the UI organisms and molecules (`ItemDetailLayout`, `CardDetail`, `ItemDetailField`, and others).

## Notes
- The "Verified" field renders only when `currentUser.updatedAt` exists. The list's partial row has no `updatedAt`, and without that guard a verified user would briefly show "Not verified".
- `analyticsConsentAt` also changes on a refusal, so it is the date of the answer, not of agreement.
- `te` is called through `i18n.te(...)` inside an arrow function and never destructured, because it is an unbound method.
- Edit and access buttons are gated by the row's `actions`, not by session rules. Only History uses `session.can`.
- The `data-test` hooks `user-verified`, `user-locale` and `user-erases-on` are set on fields for tests.
