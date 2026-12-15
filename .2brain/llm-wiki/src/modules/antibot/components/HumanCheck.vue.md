---
source: src/modules/antibot/components/HumanCheck.vue
source_sha256: 5ce29444a0f46812a83a9965de44dade0e5bb4a50c597f3df0b7fce15c029220
context_sha256: d715ce2ceedf5c7a6ef272c3e4f681ae870ec3b045e52fff8125f650b465f38b
generated_at: 2026-12-14T10:41:59.178462+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/components/HumanCheck.vue

## Purpose
A provider-neutral human-challenge widget. On mount it reads the `antibot` config from `GET /config` and renders whichever vendor is active: nothing for `none`, ALTCHA's web component for `altcha`, or Cloudflare Turnstile for `turnstile`. When the visitor passes, it emits `solved` with a token. A hosting form attaches that token to its own submit as `antibot-challenge-token` via `withAntibotToken`. This component never calls the route it protects.

## Key elements
- **Named script block**: `export default { name: 'HumanCheck' }` gives the SFC a stable name for devtools and `<KeepAlive>`, since `<script setup>` can't declare one.
- **`emit('solved', token)`**: the only output. It fires when either vendor returns a usable token.
- **`provider` ref**: `undefined` while the config is in flight. It selects the template branch (`altcha`, `turnstile`, or nothing).
- **`altchaElement` / `turnstileElement` refs**: the `<altcha-widget>` element and the Turnstile container `<div>`.
- **`turnstileGlobal()`**: reads `globalThis.turnstile` through a single narrowing cast to the local `TurnstileGlobal` interface (`render`, `remove`). It avoids a `declare global` because vue-tsc rejects ambient declarations inside `<script setup>`.
- **`loadVendorScript(src)`**: injects a `<script>` once per `src`, tracked with `data-antibot-vendor` and `data-loaded` attributes. Later callers reuse the first load. It rejects on a script error.
- **`configureAltcha()`**: fetches a challenge with `fetchAntibotChallenge()` and passes it to the widget's `.configure({ challenge })`. It does this because the response envelope wraps the challenge, which the widget's built-in URL fetch can't handle. It does nothing if the element is missing or hasn't gained `configure`.
- **`onAltchaVerified`**: reads `detail.payload` from ALTCHA's `verified` event and emits it. It ignores an empty payload.
- **`renderTurnstile(siteKey)`**: calls `turnstile.render` on the container. The `callback` emits the token, and the widget id is stored for cleanup.
- **`mountProvider(provider, parameters)`**: for `altcha`, calls `configureAltcha`. For `turnstile`, loads `scriptUrl` and then renders with `siteKey`. It is a no-op if either key is missing.
- **`onMounted`**: calls `fetchAntibotConfig()`, sets `provider`, waits for `nextTick`, then calls `mountProvider`. Any failure is caught and logged with `logger.warn`.
- **`onBeforeUnmount`**: removes the Turnstile widget if one was rendered.

## Relationships
- `src/modules/antibot/config.ts`: provides `fetchAntibotConfig`, which supplies `provider` and `parameters` (`siteKey`, `scriptUrl`).
- `src/modules/antibot/challenge.ts`: provides `fetchAntibotChallenge`, the source of the ALTCHA challenge object.
- `src/modules/antibot/index.ts`: part of the same antibot module. The file itself doesn't show what it exports.
- `src/modules/antibot/tests/human-check.spec.ts`: the component's spec. The template exposes `data-test="human-check-altcha"` and `data-test="human-check-turnstile"` hooks.
- `src/modules/account/tests/use-password-breach-check.spec.ts`: a graph neighbor. The component's code shows no direct interaction with it.

## Notes
- `nextTick()` is required: setting `provider` only schedules the `v-if` branch, so the element refs are still `undefined` right after the assignment.
- The `typeof widget.configure === 'function'` check guards against a widget whose script failed to load. In that case it stays a plain, un-upgraded element.
- Failures are deliberately swallowed and logged as warnings. The health banner already reports an unreachable API, and the form's own submit reports a refusal.
- Turnstile has no DOM event, so the token arrives only through the `render` callback.
- It imports `altcha`, which registers the web component and supplies the `AltchaWidgetElement` type, and uses a shared `logger` utility for warnings.
- The file's header comment calls this rung 3 of the ladder; the provider registry and the ladder are documented in the paired backend's antibot page.
