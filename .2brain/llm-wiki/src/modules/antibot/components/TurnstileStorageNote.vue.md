---
source: src/modules/antibot/components/TurnstileStorageNote.vue
generated_at: 2026-12-19T11:18:32.997126+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/components/TurnstileStorageNote.vue

## Purpose
A Vue single-file component that adds a row under the cookies-and-storage table. The row names Cloudflare as a third party. It appears only when the configured human check is Cloudflare Turnstile. For any other provider, while the public config is still unknown, or after a failed config read, it renders nothing. The module doc says it is contributed to the `privacy-storage` slot as one `<tbody>`.

## Key elements
- `usesTurnstile` (`ref(false)`): controls rendering. It is set to `true` only when the fetched config's `provider === 'turnstile'`.
- `onMounted` hook: calls `fetchAntibotConfig()` and sets `usesTurnstile` from the returned envelope's `provider`. If the call rejects, it logs at debug level with `logger.debug('http', '[Cookies] human-check provider not read', error)` and leaves the note hidden.
- `t` (from `useI18n`): translates the key `browser-storage.turnstile`.
- Template: `<tbody v-if="usesTurnstile">` containing one `<tr data-test="browser-storage-turnstile">`. Its single `<td colspan="7">` holds the translated text.

## Relationships
- `src/modules/antibot/config.ts`: the component imports `fetchAntibotConfig` from `../config.ts`. This supplies the public config envelope, and the component reads only its `provider` field.
- `src/modules/antibot/index.ts` and `src/modules/antibot/tests/turnstile-storage-note.spec.ts`: neighbors in the dependency graph. The component does not import `index.ts`. The module doc says the component is contributed to the `privacy-storage` slot, and `index.ts` is the likely place for that. The spec presumably covers this component, but the file content doesn't confirm either point.

## Notes
- The config is fetched on mount, so the row appears only after the request resolves. It is absent at first render.
- Errors are swallowed (debug log only), so the note is simply omitted when the config can't be read.
- `colspan="7"` ties the row to the column count of the host storage table.
- Tests can target the row with `data-test="browser-storage-turnstile"`.
