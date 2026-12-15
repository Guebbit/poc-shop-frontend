---
source: src/modules/account/views/AccountRestore.vue
source_sha256: b77db70bf82a39e122edbc496d6afdab75e2528c3e03fe66789d340848813724
context_sha256: 8da61f41d11264e0757ca4fdca26079348df3f4cc64d47216970441a82d206da
generated_at: 2026-12-14T10:34:35.819996+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/AccountRestore.vue

## Purpose
Public page that the "your account is scheduled for deletion" email links to. The one-time token in the link is the credential, so the route has no auth guard and works for signed-out visitors. The page cancels the pending deletion by rendering a token-confirmation form.

## Key elements
- **Named script block**: exports `name: 'AccountRestorePage'`, giving the SFC a stable name for devtools and `<KeepAlive>`. A separate block is needed because `<script setup>` cannot declare a name.
- **`restoreAccount`**: destructured from `useAccountProfileStore()` and passed to the card as the `spend` action. It cancels the deletion the emailed link was sent for.
- **`copy`**: translation keys under `account-restore-page.*` (`intro-message`, `label-token`, `button-submit`, `token-required`, `success`).
- **`testIds`**: `data-test` hooks `account-restore-token`, `account-restore-submit` and `account-restore-error`.
- **Template**: a `#account-restore-page` wrapper around a single `LinkTokenConfirmCard`, configured with `copy`, `test-ids`, `spend`, and `success-route="Login"`.

## Relationships
- **`src/modules/account/components/LinkTokenConfirmCard.vue`**: renders the whole form. This page only supplies copy keys, test ids, the `spend` callback and the success route, and uses the card in its ordinary (non-destructive) tone.
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` provides `restoreAccount`.
- **`src/modules/account/tests/link-token-confirm-card.spec.ts`**: a test of the shared card, listed as a graph neighbor. This page has no logic of its own to test.

## Notes
- Restoring does not sign the user in, so success routes to the `Login` page.
- The page holds no state or logic. Behavior changes belong in the card or the store.
