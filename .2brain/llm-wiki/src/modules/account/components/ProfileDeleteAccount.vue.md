---
source: src/modules/account/components/ProfileDeleteAccount.vue
source_sha256: 47f9cb891b9833aeb5d4188c5f4da3e35d3667ca9251ca08929a3e732f557824
context_sha256: 92537324d2d6bb36138af106dee45f063d41180fcc38680080dfb62e9b2a9830
<<<<<<< HEAD
generated_at: 2026-12-14T10:10:12.887441+00:00
=======
generated_at: 2026-12-19T06:11:27.385697+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileDeleteAccount.vue

## Purpose
<<<<<<< HEAD
A self-contained card with a single "delete account" button for the profile page. Clicking it opens the shared confirmation dialog. If the visitor confirms, it asks the profile store to lock the account and schedule its erasure. On success it ends the local session, sends the visitor Home, and shows a toast with the erasure date. On failure it shows an inline error next to the button instead of a toast.

## Key elements
- **Named component block** (`export default { name: 'ProfileDeleteAccount' }`): gives the SFC a stable name for devtools and `<KeepAlive>`. `<script setup>` cannot declare one itself.
- **`handleDeleteAccount`**: the click handler, wrapped in `singleFlight`. It runs `useDialogStore().confirm({ message: t('profile-page.confirm-delete-account'), color: 'error' })`. If the visitor declines, it does nothing. If they accept, it clears any previous error and calls `requestAccountDelete()`, then `leaveWithNotice`. Errors go to `reportDeleteError`.
- **`leaveWithNotice(schedule?)`**: pushes the `Home` route via `routerLinkI18n`. Once navigation finishes, it adds a toast `profile-page.deletion-scheduled` with the date from `formatDeadline(schedule?.purgeAt)`.
- **`useBlockingError()`**: supplies `deleteError`, `reportDeleteError` and `clearDeleteError`. This is the action's own error state.
- **Template**: a `v-card` (`data-test="profile-delete-account"`) containing a full-width tonal error-colored `v-btn`. Below it is an `InlineErrorAlert` bound to `deleteError` (`data-test="profile-delete-account-error"`).

## Relationships
- `src/modules/account/stores/profile.ts`: provides `useAccountProfileStore().requestAccountDelete`, which does the actual deletion request. Per the in-file doc, it also ends the local session on success.
- `src/modules/account/views/Profile.vue`: the page that hosts this component. The file's docs describe it as one of the cards in the bottom grid, alongside `ProfileSessions` and the contributed panels.
- `src/modules/account/tests/delete-account-panel.spec.ts` and `src/modules/account/tests/confirm-once.spec.ts`: the specs for this component's behavior. `confirm-once` presumably covers the `singleFlight`/confirm behavior, but that is inferred from the name.
- `src/modules/account/index.ts`: the account module entry. The file shows no direct interaction with it.

## Notes
- Errors block in place rather than appearing as a toast. The confirmation dialog closes before the request answers, so the inline alert next to the button is the only place left to show a failure (see `docs/understand/request-flow.md`, as cited in the file).
- The `schedule` argument is optional. `formatDeadline` receives `schedule?.purgeAt`, so the code allows for an API answer without dates.
- The component wraps itself in its own card on purpose. It is the most destructive control on the page, so it is kept apart from the panels above it.
=======
A self-contained card on the profile page with a single "delete account" button. Clicking it opens the app's shared confirmation dialog. If the visitor accepts, it asks the profile store to lock the account and schedule its erasure. On success it sends the visitor Home and shows a toast with the erasure date. On failure it shows an inline error next to the button instead of a toast.

## Key elements
- **Named script block**: a plain `<script>` that exports `name: 'ProfileDeleteAccount'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`handleDeleteAccount`**: the click handler, wrapped in `singleFlight` so repeat clicks can't start a second run while one is in progress.
  1. It calls `useDialogStore().confirm(...)` with the `profile-page.confirm-delete-account` message and `color: 'error'`.
  2. If the visitor declines, it returns.
  3. Otherwise it clears any previous error and calls `requestAccountDelete()`.
  4. It then chains `leaveWithNotice`, with failures going to `reportDeleteError`.
- **`leaveWithNotice(schedule?)`**: pushes the `Home` route via `routerLinkI18n`. Once the navigation finishes, it adds a toast from `profile-page.deletion-scheduled`. The toast's date is `formatDeadline(schedule?.purgeAt)`.
- **`useBlockingError()`**: supplies `deleteError`, `reportDeleteError` and `clearDeleteError`, the component's own blocked state.
- **Template**: a `v-card` (`data-test="profile-delete-account"`) containing a full-width tonal error `v-btn`. Below it is an `InlineErrorAlert` bound to `deleteError` (`data-test="profile-delete-account-error"`).

## Relationships
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore().requestAccountDelete` does the actual request. Its doc comment says it ends the local session on success.
- **`src/modules/account/views/Profile.vue`**: the profile page that uses this card. The file's header comment places it in the page's bottom grid, next to `ProfileSessions` and the contributed panels.
- **`src/modules/account/index.ts`**: the module entry, listed as a graph neighbor. This file doesn't reference it directly.
- **`src/modules/account/tests/delete-account-panel.spec.ts`** and **`src/modules/account/tests/confirm-once.spec.ts`**: the specs for this component and its confirm flow. They most likely rely on the `data-test` hooks and the single-flight behavior, but their contents aren't visible here.
- **Shared infrastructure** (not graph neighbors; imported through path aliases):
  - the shared dialog store (`useDialogStore`)
  - `useBlockingError` and `singleFlight`
  - `formatDeadline`
  - `routerLinkI18n`
  - `InlineErrorAlert`
  - `useNotificationsStore` (`@guebbit/vue-toolkit`)

## Notes
- The error is shown inline on purpose. The confirmation dialog closes before the request answers, so a failure has no other place to appear. The header comment points to `docs/understand/request-flow.md` for this convention.
- The success toast is added only after the router push to Home resolves. The session is already gone by then, so the profile page has nothing left to show.
- `schedule` is optional. If the API sends no `purgeAt`, `formatDeadline` is called with `undefined`. How it handles that isn't visible here.
- The component wraps itself in its own `v-card`, so the parent doesn't need to provide a card.
>>>>>>> core
