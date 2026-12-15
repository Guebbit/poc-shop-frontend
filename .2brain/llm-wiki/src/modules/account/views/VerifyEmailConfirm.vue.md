---
source: src/modules/account/views/VerifyEmailConfirm.vue
source_sha256: ca94453849ec00cafad3b89592bd1ada89e4e267fbc70329f99e09ee5abbd7aa
context_sha256: 8da61f41d11264e0757ca4fdca26079348df3f4cc64d47216970441a82d206da
generated_at: 2026-12-14T10:37:42.684824+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/VerifyEmailConfirm.vue

## Purpose
Public page where a visitor lands from the emailed verification link and confirms their email address with the token. The visitor is not necessarily signed in, so the token itself is the credential. The page does not build the form. It passes `LinkTokenConfirmCard` its store action, translation keys, test hooks and success destination.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'VerifyEmailConfirmPage'`. This gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` cannot declare one.
- **`confirmEmailVerification`**: destructured from `useAccountProfileStore()` and passed to the card as `spend`. It is the call that confirms the address against the token.
- **`copy`**: translation keys under `verify-email-confirm-page.*`: `intro`, `label-token`, `button-submit`, `token-required` and `success`.
- **`testIds`**: `data-test` hooks `verify-token`, `verify-submit` and `verify-email-confirm-error`.
- **Template**: a `<div id="verify-email-confirm-page">` wrapping a single `<LinkTokenConfirmCard>`, configured with `:copy`, `:test-ids`, `:spend` and `success-route="Home"`.

## Relationships
- **`src/modules/account/components/LinkTokenConfirmCard.vue`**: the child component that renders the token form. It receives `copy`, `testIds`, `spend` and `successRoute` as props.
- **`src/modules/account/stores/profile.ts`**: provides `useAccountProfileStore`, the source of `confirmEmailVerification`.
- **`src/modules/account/tests/link-token-confirm-card.spec.ts`**: tests the card component. This page has no logic of its own beyond supplying the card's configuration.

## Notes
- On success the card navigates to the `Home` route. The file's comment says a live session there will show the verification banner gone.
- The page has no state or handlers of its own. Behaviour changes belong in `LinkTokenConfirmCard` or the store.
