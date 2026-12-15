---
source: src/modules/antibot/config.ts
generated_at: 2026-12-14T10:42:16.637983+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/config.ts

## Purpose
Provides the human-check (antibot) provider configuration for this deployment, read from the public config. It sits in the antibot module rather than `src/infrastructure/http/antibot.ts` because the only readers are this module's widget and its storage note.

## Key elements
- `fetchAntibotConfig()` — the only export. Calls `loadConfig()` and returns the `antibot` member of the public config, which says which provider is active and what `HumanCheck.vue` needs to render its widget. Rejects with `Error('The public config could not be read')` if `loadConfig()` yields a falsy value.

## Relationships
- Depends on `loadConfig` from `@/infrastructure/config.ts`, the shared public-config loader (not one of the listed graph neighbors).
- Its documented consumers are `src/modules/antibot/components/HumanCheck.vue` (the widget) and `src/modules/antibot/components/TurnstileStorageNote.vue` (the storage note).
- `src/modules/antibot/tests/config.spec.ts` covers this file. `src/modules/antibot/tests/human-check.spec.ts` and `src/modules/antibot/tests/turnstile-storage-note.spec.ts` cover the components that read it.
- `src/modules/antibot/index.ts` is a graph neighbor of this file. The file content shows nothing about how the two interact.

## Notes
- The `antibot` object is shared with every other reader of the public config, not a copy. Treat it as read-only.
- The function returns a new promise on each call. Caching, if any, is up to `loadConfig`.
