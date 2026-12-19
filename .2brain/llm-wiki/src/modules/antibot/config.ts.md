---
source: src/modules/antibot/config.ts
generated_at: 2026-12-19T11:18:41.786943+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/config.ts

## Purpose
Exposes the active human-check (antibot) provider configuration for this module. It reads the `antibot` member of the public config, so the widget and its storage note can learn which provider the deployment runs. It sits in the module, not in `src/infrastructure/http/antibot.ts`, because only this module's widget and storage note read it.

## Key elements
- `fetchAntibotConfig()` is the only export.
  - It calls `loadConfig()` from `src/infrastructure/config.ts` and returns a promise of `config.antibot`.
  - The result names the active provider and carries what `HumanCheck.vue` needs to render its widget.
  - It rejects with `Error('The public config could not be read')` when `loadConfig()` yields a falsy value.

## Relationships
- **`src/infrastructure/config.ts`:** supplies `loadConfig`. The `antibot` value is the shared public-config member that other readers also use. This file is not a listed graph neighbor.
- **`src/modules/antibot/components/HumanCheck.vue`:** uses the returned config to render its widget.
- **`src/modules/antibot/components/TurnstileStorageNote.vue`:** the module's other reader of this config.
- **`src/modules/antibot/index.ts`:** a neighbor in the module's dependency graph. The file content doesn't show how it uses this one.
- **`src/modules/antibot/tests/config.spec.ts`, `src/modules/antibot/tests/human-check.spec.ts`, `src/modules/antibot/tests/turnstile-storage-note.spec.ts`:** specs for this file and its two consumers.

## Notes
- The returned `antibot` object is shared with every other config reader, so don't mutate it.
- Callers must handle rejection when the config can't be read.
