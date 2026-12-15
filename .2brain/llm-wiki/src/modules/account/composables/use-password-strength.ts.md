---
source: src/modules/account/composables/use-password-strength.ts
source_sha256: 638be6b7de9965ec89c02ed5165d2451bbee173af3d9b96c6b3bd50c9b421a47
context_sha256: 8b7126cd3e3c2b8322783b067e83e61ca9a5d628c0043f8425f5aac73df0bfe8
generated_at: 2026-12-14T10:13:30.030069+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/composables/use-password-strength.ts

## Purpose
Vue composable that scores a password's strength locally with zxcvbn on every change. The result is advisory only. It is kept separate from `use-password-breach-check.ts` so this file never touches the network and the breach check never loads zxcvbn's dictionaries. A page that uses only one composable pays only for that one.

## Key elements
- `usePasswordStrength(password: Ref<string>)`: the exported composable. It watches `password` (with `immediate: true`) and returns `{ score }`.
  - `score` is a `ref` holding zxcvbn's 0–4 scale. It is `undefined` for an empty field and until the zxcvbn chunk has loaded.
- `loadZxcvbn()`: module-private lazy loader.
  - It dynamically imports `@zxcvbn-ts/core`, `@zxcvbn-ts/language-common` and `@zxcvbn-ts/language-en`, so Vite splits them into their own chunk.
  - It builds one `ZxcvbnFactory` from the merged common and English dictionaries, the adjacency graphs and the English translations.
  - It caches the promise in `zxcvbnPromise`, so all password fields on all pages share one instance.

## Relationships
- `src/modules/account/components/PasswordStrengthMeter.vue`, `src/modules/account/index.ts` and `src/modules/account/tests/use-password-strength.spec.ts` are the graph neighbors. The file content shows no imports of them and no references to them. Their exact interactions are not visible here. By its name, the spec file presumably tests this composable.
- Its only runtime dependencies are `vue` and the three `@zxcvbn-ts` packages.

## Notes
- Advisory only. Consumers must not block submission on `score`. The schema and server-side checks are the real gate.
- Stale results are discarded. After the async load, the score is written only if `password.value` still equals the candidate that triggered it.
- On a failed load (e.g. offline), the cached promise is reset to `undefined`, so the next keystroke retries. The failure is swallowed, so the meter simply doesn't show.
- The load is fire-and-forget (`void`), and nothing awaits it.
- Nothing is loaded until the composable is called with a non-empty password. This keeps the multi-MB dictionaries out of initial page load.
