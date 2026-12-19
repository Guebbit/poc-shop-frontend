---
source: src/modules/tasks/helpdesk.ts
source_sha256: 61e97e0535759bddaaef55552560148cf8136752fda8183e5d7a2b6032c5c1b8
context_sha256: 87af931e1eb6dcb9bd17c9b71d53d1a1df68a3b856098407327d0a912df4f7f7
generated_at: 2026-12-19T11:48:39.059529+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/helpdesk.ts

## Purpose
Exposes the helpdesk (Zammad) address for the tasks module. It is the one deployment value the module reads from the container. Staff sign in to the helpdesk through the "Helpdesk" entry, and this file supplies that entry's target URL.

## Key elements
- `readZammadUrl(): string | undefined`: returns the trimmed runtime `ZAMMAD_URL`. If that is unset, it falls back to the build-time `VITE_ZAMMAD_URL`. If neither is set, it returns `undefined`.

## Relationships
- Listed neighbors are `src/modules/tasks/routes.ts` and `src/modules/tasks/tests/helpdesk.spec.ts`. The file content doesn't show how either one uses this function. The spec presumably covers `readZammadUrl`.

## Notes
- An `undefined` result means the deployment has no helpdesk, so the staff "Helpdesk" entry should not exist. Callers need to handle that case.
- The runtime value takes precedence over the build-time `import.meta.env.VITE_ZAMMAD_URL`. Empty values fall through to the next source. The build-time value is trimmed. The doc comment says the result is trimmed, and the code doesn't show whether the runtime lookup does this itself.
