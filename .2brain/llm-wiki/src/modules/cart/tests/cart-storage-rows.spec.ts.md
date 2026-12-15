---
source: src/modules/cart/tests/cart-storage-rows.spec.ts
source_sha256: d4d1a9dfe322fd354ec64a09041b3df79412cae4ba475f04d53a92fbd6928eea
context_sha256: 146607642c4282f21afc7b300741a6eb20f10e956e9a6c0b649db0db3e6688df
generated_at: 2026-12-14T10:54:57.147227+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/cart-storage-rows.spec.ts

## Purpose
Vitest spec for the `CartStorageRows` component, which renders the cookies-and-storage rows owned by the `cart` module. It checks which storage entries are listed and that the checkout draft row is described as a key prefix followed by an account id.

## Key elements
- `vi.mock('vue-i18n', ...)`: keeps the real module but replaces `useI18n` with a stub whose `t` returns the translation key. Assertions therefore compare against raw keys such as `browser-storage.checkout-draft-suffix`.
- `mountRows()`: mounts `CartStorageRows` with the shared `vuetify` plugin (`@/ui/vuetify`). It mounts without a wrapping table, because a bare `<tbody>` needs none.
- Test "names the checkout draft as followed by an account id": finds `[data-test="storage-row-checkoutDraft"]` and expects its text to contain `checkout-draft:` and the key `browser-storage.checkout-draft-suffix`.
- Test "lists the guest cart and the checkout attempt, and nothing of the session": expects `storage-row-guestCart` and `storage-row-checkoutAttempt` to exist and `storage-row-session` not to exist.

## Relationships
- Tests `src/modules/cart/components/CartStorageRows.vue`, imported through a relative path. The spec relies on that component's `data-test="storage-row-<name>"` attributes and its `checkout-draft:` text.
- Imports the app's Vuetify instance from `@/ui/vuetify`.

## Notes
- The session row is deliberately absent, so the test asserts it does not exist. The `cart` module only lists its own storage entries.
- Text assertions rely on the i18n stub returning keys, not translated strings.
