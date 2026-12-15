---
source: src/modules/observability/enums.ts
source_sha256: 0252c33dd05ded4b43ed3e5f4608c19352f357627ff511b5b6ada7cd64fb1fff
context_sha256: 9000bda96cec669d3926303c089373fe57abbbd20b6c63a6b79c20f658440378
generated_at: 2026-12-14T11:45:04.939447+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/enums.ts

## Purpose
Re-exports the runtime enum constants that the observability module's templates branch on, taken from the generated API (`@api`). A `.vue` file may not import `@api` directly, so the enums are surfaced through this plain TS file. For the audit trail, the enum is the outcome filter, which is closed to its set in the URL.

## Key elements
- `ListAuditEntriesOutcome` — re-exported unchanged from `@api`. It is the enum for the audit-entry outcome filter.

## Relationships
- `src/modules/observability/index.ts` — the module barrel publishes these enums, so siblings read them from `@/modules/observability`.
- `src/modules/observability/components/AdminAuditTab.vue` — a consumer of the enum, which it uses in its template because it cannot import `@api` itself.

## Notes
- The file holds no logic, only re-exports. Each enum is re-exported one at a time, not with `export *`.
- Add new template-facing enums here, then publish them through the barrel.
