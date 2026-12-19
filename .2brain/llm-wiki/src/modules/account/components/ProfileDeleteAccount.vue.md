---
source: src/modules/account/components/ProfileDeleteAccount.vue
source_sha256: 47f9cb891b9833aeb5d4188c5f4da3e35d3667ca9251ca08929a3e732f557824
context_sha256: 92537324d2d6bb36138af106dee45f063d41180fcc38680080dfb62e9b2a9830
generated_at: 2026-12-19T11:08:21.535365+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/ProfileDeleteAccount.vue

## Purpose
A self-contained card with a single "delete account" button for the profile page. Clicking it opens the shared confirmation dialog. If the visitor accepts, it asks the profile store to lock the account and schedule its erasure. On success it sends the visitor Home with a toast giving the erasure date. On failure it shows an inline error next to the button instead of a toast.

## Key elements
- **Named script block**: a plain `<script>` that exports `name: 'ProfileDeleteAccount'`. This gives the component a stable name for devtools and `<KeepAlive>`, which `<script setup>` can't declare itself.
- **`handleDeleteAccount`**: the click handler, wrapped in `singleFlight`.
  - It calls `useDialogStore().confirm(...)` with `profile-page.confirm-delete-account` and `color: 'error'`.
  - If the visitor declines, it returns without doing anything.
  - If they accept, it clears any previous error and calls `requestAccountDelete()`.
  - It then chains `leaveWithNotice` and routes any rejection to `reportDeleteError`.
- **`leaveWithNotice(schedule?)`**: pushes to the `Home` route via `routerLinkI18n({ name: 'Home' })`. It then calls `addMessage` with `profile-page.deletion-scheduled`, passing `formatDeadline(schedule?.purgeAt)` as the date.
- **`useBlockingError()`**: supplies `deleteError`, `reportDeleteError` and `clearDeleteError`, which hold the failure state for this one action.
- **Template**: a `v-card` (`data-test="profile-delete-account"`) containing a block, tonal, error-colored `v-btn`. Below it is an `InlineErrorAlert` bound to `deleteError` (`data-test="profile-delete-account-error"`).

## Relationships
- **`src/modules/account/stores/profile.ts`**: provides `useAccountProfileStore().requestAccountDelete`. The component's own comments say this locks the account, schedules erasure and ends the local session on success.
- **`src/modules/account/views/Profile.vue`**: the profile page. The component's doc comment says it sits in the page's bottom grid beside `ProfileSessions` and the contributed panels, in its own card.
- **`src/modules/account/index.ts`**: not referenced in the file's code, so I can't say how it uses this component.
- **`src/modules/account/tests/delete-account-panel.spec.ts`** and **`src/modules/account/tests/confirm-once.spec.ts`**: test files listed as neighbors. The component exposes `data-test` hooks, and `singleFlight` guards against repeated confirms. The file doesn't show what the specs assert.

## Notes
- Failures are deliberately shown inline rather than as a toast. The confirmation dialog has already closed by the time the request answers, so the error is shown next to the button that started the action. The file points to `docs/understand/request-flow.md` for the rationale.
- Navigation happens before the toast. The toast is added only after `router.push` resolves.
- `schedule` is optional, so `formatDeadline` may receive `undefined`. What it returns in that case isn't visible here.
- The card wraps itself, as its sibling panels do, to keep the most destructive control visually apart from the panels above it.
