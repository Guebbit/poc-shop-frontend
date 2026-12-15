---
source: tests/unit/ui/secret-reveal-modal.spec.ts
source_sha256: e79eb8c08cac8dfff773ab411700965fbc0302c343fdecae656327dc5fa62efc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:11:25.034661+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/secret-reveal-modal.spec.ts

## Purpose
Vitest unit tests for `SecretRevealModal.vue`, a dialog that shows a one-time secret. The main concern is the copy-to-clipboard button: when `copyToClipboard` resolves `false`, the failure used to be silent, so the visitor believed the secret was copied and could not get it back after the dialog closed. The file also covers the modal's dialog wiring and slot.

## Key elements
- **`vi.hoisted` mocks** (`addMessageMock`, `copyToClipboardMock`): created with `vi.hoisted` because `@guebbit/vue-toolkit`'s import graph pulls in `@guebbit/js-toolkit` while the mock factory runs. This can evaluate both factories before a plain top-level `const` would be initialized.
- **`vi.mock('@guebbit/vue-toolkit')`**: keeps the real module, including the real `EToastType` enum, and replaces `useNotificationsStore` with one that exposes only the `addMessage` spy.
- **`vi.mock('@guebbit/js-toolkit')`**: keeps the real module and replaces `copyToClipboard` with a spy.
- **`beforeAll` / `beforeEach`**: `beforeAll` loads the `en` locale. `beforeEach` clears `addMessageMock` and resets `copyToClipboardMock`.
- **`mountModal(props)`**: mounts the modal with the Vuetify and i18n plugins. `VDialog` is stubbed as a pass-through `<div v-if="modelValue">` so the card renders in place instead of being teleported to `document.body`.
- **`clickCopy(wrapper)`**: clicks `button[aria-label]`, which is the icon-only copy button.
- **Copying the secret**:
  - A clipboard result of `true` toasts `enMessages.generic.copied`.
  - A result of `false` toasts `enMessages.generic['secret-reveal-copy-failed']` with `EToastType.DANGER`.
- **Owning its dialog**:
  - The card, with its `secret-reveal-value` text, shows while `secret` is set and disappears once it is cleared to `undefined`.
  - Two instances on one page get distinct `.v-card-title` ids, and each dialog's `aria-labelledby` matches those ids.
- **Extra content**: the default slot renders inside `[data-test=secret-reveal]`. With no slot passed, no extra content appears.

## Relationships
No graph neighbors are listed, so no relationships to other files in the dependency graph are documented. The file imports the component under test, the Vuetify and i18n setup, the English locale messages, and the two `@guebbit` toolkit packages (partially mocked).

## Notes
- The `VDialog` stub is repeated inline in the two tests that don't use `mountModal`, because `mountModal` only takes `props`.
- Async assertions use `vi.waitFor` after the click, since the clipboard promise resolves asynchronously.
- Expected toast text is read from the English locale messages rather than hard-coded, so the tests follow locale changes.
