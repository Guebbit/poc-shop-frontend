---
source: src/modules/antibot/tests/turnstile-storage-note.spec.ts
source_sha256: f031f307642a24c5ab4067d277b80c4c3c59ae7ae08f85e6d45d9038cc5c6be8
context_sha256: 0c59b7a725aeef9248386f8e047b4e704141431df81e8f06bb489aabe8b38d43
generated_at: 2026-12-14T10:43:25.403882+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/turnstile-storage-note.spec.ts

## Purpose
Vitest spec for the `TurnstileStorageNote` component. The component names Cloudflare as a third party under the privacy page's storage table, and it should appear only when the configured human check is Turnstile. These tests check that conditional rendering.

## Key elements
- **`vi.mock('vue-i18n', ...)`**: keeps the real module but replaces `useI18n` with a `t` that returns the key unchanged.
- **`vi.mock('../config.ts', ...)`**: replaces `fetchAntibotConfig` with a `vi.fn()`.
- **`config(provider)`**: builds a fake config answer with the given `provider`, empty `parameters`, and a fixed `rungs` object (`identityBudgets: true`, `emailPolicy: 'off'`).
- **`mountNote()`**: mounts the component with the Vuetify plugin, awaits `flushPromises()`, and resolves to the wrapper.
- **`beforeEach`**: resets the `fetchAntibotConfig` mock.
- **Test 1, "names Cloudflare only when the human check is Turnstile"**: with provider `'none'`, `[data-test="browser-storage-turnstile"]` must not exist. With provider `'turnstile'`, it must exist.
- **Test 2, "leaves the note out when the provider could not be read"**: `fetchAntibotConfig` rejects, and the element must not exist.

## Relationships
- **`src/modules/antibot/components/TurnstileStorageNote.vue`**: the component under test. It is mounted and inspected through its `data-test="browser-storage-turnstile"` hook.
- **`src/modules/antibot/config.ts`**: the module that provides `fetchAntibotConfig`. It is mocked, so the tests never read a real provider. The mock's return shape (`provider`, `parameters`, `rungs`) is what the component receives.

## Notes
- The tests return promises rather than using `async`/`await`.
- The first test mounts twice in a single `it`, changing the mocked resolved value between mounts.
- A failed config fetch is expected to hide the note rather than show it.
- The Vuetify instance from `@/ui/vuetify` is installed as a global plugin when mounting.
