---
source: src/modules/antibot/module.ts
source_sha256: a1e45fe8c1e4ad6c3fb2b5f471de2708926d7c3d6611aa0af6ba0fbd50fd921a
context_sha256: 02f852aea0552cf0db3fdf0fdfdbd154efa0c244edddc1c8f98b68320863a77a
generated_at: 2026-12-14T10:42:35.137650+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/module.ts

## Purpose
App-module manifest for the `antibot` module, which has no routes of its own. It contributes the human-check widget to the `human-check` slot (rendered by every form that sends an antibot token) and a note to the privacy page's storage table.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object, with `name: 'antibot'`, empty `routes`, `slots`, `locales` and an optional `devBlocks`.
- **`slots['human-check']`**: lazy `HumanCheck.vue` via `defineAsyncComponent`. It is lazy because that component imports `altcha`, and a static import would pull the vendor widget into the entry chunk (guarded by `tests/cross-cutting/entry-chunk-budget.spec.ts`).
- **`slots['privacy-storage']`**: lazy `TurnstileStorageNote.vue`, which names Cloudflare on the privacy page when the check is Turnstile.
- **`locales`**: lazy-loaded `en` and `it` JSON dictionaries, wrapped with `dictionary`.
- **`devBlocks`**: a "Human check" dev-info block, set only when `import.meta.env.DEV` is true, and `undefined` otherwise. It has three lines:
  - A pointer to the Signup route in the `account` module.
  - A live detail line built from `publicConfig.value`, showing `antibot.provider`, "identity budgets always on" and `antibot.rungs.emailPolicy`. It shows "unknown: the API did not answer" if the config isn't loaded.
  - A `serverOnly` line for the check itself.

## Relationships
- `src/modules/antibot/tests/development-block.spec.ts` is the neighbor test, which presumably covers the dev-only block. The manifest itself doesn't reference it.

## Notes
- Vite folds `import.meta.env.DEV` to false in a build, so the dev-block text never reaches production.
- Keep `HumanCheck.vue` lazily imported, or the entry-chunk budget test will break.
