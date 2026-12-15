---
source: src/modules/users/enums.ts
source_sha256: a22e820b6698871d16a2f5b5d23131ed4c2fa9e2aad0cdd95fcf188b8654781e
context_sha256: be719de1f6c0c65a06a0a0208dc8c4d808430c0074971114eee8dcb6718d6c87
generated_at: 2026-12-14T13:05:35.136254+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/enums.ts

## Purpose
Re-exports the runtime enum constants from the generated API (`@api`) that the users module's templates branch on. A `.vue` file may not import `@api` directly, so the enums are routed through this file and published by the module barrel.

## Key elements
- `DeletedFilter`: enum re-exported from `@api`. The file doesn't show its members.
- `UserSortItem`: enum re-exported from `@api`. These are the server-side sort tokens that say which columns the users table may sort by.

## Relationships
- `src/modules/users/index.ts`: the barrel publishes these exports, so siblings read them from `@/modules/users`.
- `src/modules/users/views/UsersList.vue`: a neighbor in the dependency graph. It is the kind of template that branches on these enums, but the file content doesn't show how it imports them.

## Notes
- The file contains no logic. It is a single `export { ... } from '@api'` statement.
- Add new enums here one at a time (named re-exports), not as a wildcard.
