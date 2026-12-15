---
source: src/modules/antibot/components/TurnstileStorageNote.vue
generated_at: 2026-12-14T10:42:09.076247+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/components/TurnstileStorageNote.vue

## Purpose
A Vue single-file component that adds a row under the cookies-and-storage table naming Cloudflare as a third party. It is shown only when the configured human check is Cloudflare Turnstile. For any other provider, or while the public config is unknown, it renders nothing. It is contributed to the `privacy-storage` slot as a single `<tbody>`.

## Key elements
- `usesTurnstile` (`ref<boolean>`): starts `false`. It becomes `true` only when the fetched config's `provider` is `'turnstile'`.
- `onMounted` hook: calls `fetchAntibotConfig()` and sets `usesTurnstile` from `envelope.provider`. If the fetch fails, it logs at debug level (`logger.debug('http', '[Cookies] human-check provider not read', error)`) and leaves the note hidden.
- `t` (from `useI18n`): translates the `browser-storage.turnstile` message shown in the row.
- Template: `<tbody v-if="usesTurnstile">` containing one `<tr data-test="browser-storage-turnstile">` with a single `<td colspan="7">`.

## Relationships
- `src/modules/antibot/config.ts`: provides `fetchAntibotConfig`, which supplies the public config (the `provider` field) that decides visibility.
- `src/modules/antibot/index.ts`: not imported here. The module doc comment says the component is contributed to the `privacy-storage` slot, which presumably happens in that module entry.
- `src/modules/antibot/tests/turnstile-storage-note.spec.ts`: the spec for this component. The `data-test="browser-storage-turnstile"` attribute is the likely test hook.

## Notes
- The config is fetched on mount, so the row appears only after the request resolves. A failed read hides the note rather than showing an error.
- `colspan="7"` is hard-coded, so it must match the column count of the surrounding storage table.
- It also depends on `logger` and `vue-i18n`, which are outside the listed graph neighbors.
