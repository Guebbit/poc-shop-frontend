---
source: src/modules/account/views/EmailChangeConfirm.vue
source_sha256: 1f11910d756b71fba2de2e4d8650357db40c3d38014553a2f9fa1a6a7c9d851d
context_sha256: 96efbf9492137afc9876b5095799ee3b0f6632806f8d6ca268117c13e2088047
generated_at: 2026-12-14T10:35:00.386530+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/EmailChangeConfirm.vue

## Purpose
Public confirm page for an email change. The token mailed to the new address is the credential. The page is a thin wrapper that configures a shared `LinkTokenConfirmCard` with this flow's translation keys, test hooks and submit action.

## Key elements
- **`export default { name: 'EmailChangeConfirmPage' }`** (separate `<script>` block): gives the component a stable `name` for devtools and `<KeepAlive>`. It is needed because `<script setup>` cannot declare one.
- **`confirmEmailChange`**: destructured from `useAccountProfileStore()`. It confirms the new address against the emailed token and is passed to the card as `spend`.
- **`copy`**: translation keys under `email-change-confirm-page.*`: `intro`, `label-token`, `button-submit`, `token-required`, `success`.
- **`testIds`**: `data-test` hooks `email-change-token`, `email-change-submit` and `email-change-confirm-error`.
- **Template**: a `div#email-change-confirm-page` containing `<LinkTokenConfirmCard>` with `copy`, `test-ids`, `spend` and `success-route="Home"`.

## Relationships
- **`src/modules/account/components/LinkTokenConfirmCard.vue`**: renders the token form. This page supplies its props (`copy`, `test-ids`, `spend`, `success-route`). The same card is shared with the verify-email confirm flow.
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` provides `confirmEmailChange`, the action the card calls to submit the token.

## Notes
- The server validates this token as a different token type from the verify-email token, so the two are not interchangeable even though the form is the same.
- On success the card navigates to the `Home` route. A live session there shows the new address.
