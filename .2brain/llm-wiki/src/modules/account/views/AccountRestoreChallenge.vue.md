---
source: src/modules/account/views/AccountRestoreChallenge.vue
source_sha256: 995b240a659cf6a30e25a7d281402871078e597da66e1956b96e464df353bdc3
context_sha256: ffd77f7ade8488c20940c650398c1845ca58cdc4ea7506ab7c4529fa9f15bec0
generated_at: 2026-12-14T10:34:51.374376+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/AccountRestoreChallenge.vue

## Purpose
Final step of sign-in for an account that is in its deletion grace period. The credentials have already been verified but no session exists yet. The page offers the visitor two choices: restore the account, which redeems the claim check, starts a session and redirects as a normal login would, or leave it to be erased on schedule. It is a guest route. A visitor who arrives with no pending offer (for example after a reload or from a bookmark) is redirected to `Login`.

## Key elements
- **Component name block**: a separate `<script>` block sets `name: 'AccountRestoreChallengePage'`, because `<script setup>` cannot declare a name. The name is used by devtools and `<KeepAlive>`.
- **`restore`**: the `useAccountDeletionRestoreStore()` instance. It is used for its actions (`restoreAndSignIn`, `clear`) and, through `storeToRefs`, for the `pending` and `loading` refs.
- **`pending`**: the current offer. The whole template is rendered under `v-if="pending"`, and `pending.purgeAt` is shown in the intro text via `formatDeadline`.
- **`onMounted`**: if there is no `pending` offer, it calls `router.replace` to `Login`.
- **`handleRestore`**: clears any previous error, calls `restore.restoreAndSignIn()`, then `redirectAfterLogin()`. A failure is passed to `reportRestoreError`, so the refusal is shown in place.
- **`handleLeave`**: clears the offer and pushes to `Home`. The account stays locked and is erased on schedule.
- **`onUnmounted(restore.clear)`**: clears the offer when the view is unmounted, so a spent or abandoned offer does not survive to the next visit.
- **Template**: a card with a title, an intro that includes the purge date, a primary restore button, an `InlineErrorAlert` and a text "leave" button. The restore button shows `loading`, and the leave button is disabled while `loading`. Both buttons and the alert carry `data-test` attributes (`account-restore-challenge-restore`, `-error`, `-leave`).

## Relationships
- **`src/modules/account/stores/deletion-restore.ts`**: supplies the `pending` offer, the `loading` flag, and the `restoreAndSignIn` and `clear` actions that drive the page.
- **`src/modules/account/composables/use-post-login-redirect.ts`**: `redirectAfterLogin` sends the user to their intended destination after a successful restore.
- **`src/modules/account/tests/account-restore-challenge-view.spec.ts`**: the spec for this view. It likely targets the `data-test` hooks.
- **`src/infrastructure/utils/logger.ts`**: listed as a neighbor, but this file does not import it directly.

Other imports are `useBlockingError` (error state for the restore button), `formatDeadline`, `InlineErrorAlert`, and `routerLinkI18n` (builds the route locations for `Login` and `Home`).

## Notes
- The restore error is a blocking message tied to the button rather than to a form field. The source comment explains that a spent or expired claim check names no field.
- Both navigations discard their promises with `void` or `.then(() => undefined)`. The eslint-disable comment says vue-router reports failed navigations through `router.onError`.
- Because the template is gated on `pending`, the page renders nothing for a visitor with no offer while the redirect to `Login` happens.
