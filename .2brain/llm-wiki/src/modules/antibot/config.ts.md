---
source: src/modules/antibot/config.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:42:16.637983+00:00
=======
generated_at: 2026-12-19T06:18:10.494848+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/config.ts

## Purpose
<<<<<<< HEAD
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
=======
Exposes the human-check (antibot) provider configuration for the deployment, read from the public config. It sits inside the antibot module rather than in `src/infrastructure/http/antibot.ts` because the only readers are this module's widget and its storage note.

## Key elements
- `fetchAntibotConfig()`: calls `loadConfig()` from `src/infrastructure/config.ts` and returns the `antibot` member of the public config. That member tells you which provider is active and holds what `HumanCheck.vue` needs to render its widget. It rejects with `Error('The public config could not be read')` if `loadConfig()` resolves to a falsy value.

## Relationships
- Reads from `src/infrastructure/config.ts` through `loadConfig`. The `antibot` config is shared with every other reader of the public config.
- `src/modules/antibot/components/HumanCheck.vue` is the consumer the config is shaped for. It uses the result to render its widget.
- `src/modules/antibot/components/TurnstileStorageNote.vue` is the other intended reader, per the module comment.
- `src/modules/antibot/index.ts` and `src/modules/antibot/tests/config.spec.ts` are graph neighbors of this file. `src/modules/antibot/tests/human-check.spec.ts` and `src/modules/antibot/tests/turnstile-storage-note.spec.ts` cover the two components. The file content doesn't show how any of these use it.

## Notes
- The function doesn't cache or transform anything. It returns whatever `config.antibot` holds, and any caching would happen inside `loadConfig`.
- Callers must handle rejection, which happens when the config could not be read.
>>>>>>> core
