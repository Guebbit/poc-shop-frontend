---
source: src/modules/tasks/helpdesk.ts
generated_at: 2026-12-14T12:58:41.330695+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/helpdesk.ts

## Purpose
Provides the helpdesk (Zammad) address for the tasks module. It is the one deployment value the module reads from the container. The URL is the target of the staff "Helpdesk" entry. If no URL is configured, the deployment has no helpdesk and that entry does not exist.

## Key elements
- `readZammadUrl(): string | undefined`: returns the trimmed runtime or build-time `ZAMMAD_URL`, or `undefined` when neither is set.
  - It first checks `runtimeValue('ZAMMAD_URL')`, imported from `@/infrastructure/runtime-config.ts`.
  - If that is empty, it falls back to `import.meta.env.VITE_ZAMMAD_URL`, trimmed.
  - Empty values become `undefined`.

## Relationships
- Imports `runtimeValue` from `@/infrastructure/runtime-config.ts`. That file is not one of this file's graph neighbors.
- The graph neighbors `src/modules/tasks/routes.ts` and `src/modules/tasks/tests/helpdesk.spec.ts` are related to this file in the dependency graph. The file's content shows no further detail about how they interact with it.

## Notes
- The runtime value takes precedence over the build-time `VITE_ZAMMAD_URL`.
- Only the build-time fallback is explicitly trimmed in this file. The doc comment says the result is trimmed, so `runtimeValue` may handle trimming itself, but that isn't visible here.
- Callers should treat `undefined` as "no helpdesk" and omit the entry rather than render a broken link.
