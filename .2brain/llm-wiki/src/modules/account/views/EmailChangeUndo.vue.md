---
source: src/modules/account/views/EmailChangeUndo.vue
source_sha256: 086110c6ed26b96e0eb4fa4883f6941f0928c0b473aa0822395517be511d1998
context_sha256: 8da61f41d11264e0757ca4fdca26079348df3f4cc64d47216970441a82d206da
generated_at: 2026-12-14T10:35:10.119265+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/views/EmailChangeUndo.vue

## Purpose
Public page for undoing an email change. The link is sent to the OLD address, and its token (its own type server-side) is the credential. The page is a thin wrapper that configures the shared `LinkTokenConfirmCard` form with this page's translation keys, test hooks, and the store action that spends the token. On success it routes to Login, because the server ended every session and nothing is left signed in.

## Key elements
- `export default { name: 'EmailChangeUndoPage' }`: a separate plain `<script>` block that gives the SFC a stable name for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- `undoEmailChange`: destructured from `useAccountProfileStore()`. It spends the undo token and is passed to the card as `spend`.
- `copy`: translation keys under `email-change-undo-page.*` for `intro`, `label` (`label-token`), `submit` (`button-submit`), `tokenRequired` and `success`.
- `testIds`: `data-test` hooks `email-change-undo-token`, `email-change-undo-submit` and `email-change-undo-error`.
- Template: a `<div id="email-change-undo-page">` containing a single `LinkTokenConfirmCard` with `:copy`, `:test-ids`, `:spend` and `success-route="Login"`.

## Relationships
- `src/modules/account/components/LinkTokenConfirmCard.vue`: renders the form and does the work. This view only supplies its props (`copy`, `test-ids`, `spend`, `success-route`).
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore` supplies `undoEmailChange`.
- `src/modules/account/tests/link-token-confirm-card.spec.ts`: a test neighbor of the card component. The view has no logic of its own to test.

## Notes
- `undoEmailChange` is destructured directly from the store, so it is used as a standalone function.
- This file has no state or logic of its own. Behavior changes belong in the card component or the store.
