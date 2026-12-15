---
source: src/modules/locales/domain/enums.ts
source_sha256: b07c4dab469160c9c0406bbd198356b9c33aa4de8a642dcfb8c92927794dbb62
context_sha256: 2121526fbfebd1526b63713e33c59ae96151fda3f596a3a3a4a7630136de04a5
generated_at: 2026-12-14T11:24:17.804468+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/domain/enums.ts

## Purpose
Exposes the runtime enum constants that the locales module's templates branch on. It re-exports them one at a time from the generated API, because a `.vue` file may not import `@api` directly. The enum describes translation provenance. It is stamped onto a save, not read back from one.

## Key elements
- `TranslationOrigin`: a runtime enum re-exported from `@api`. This file defines no values of its own.

## Relationships
- `src/modules/locales/index.ts`: the module barrel publishes these enums. Siblings should import them from `@/modules/locales`, not from this file.
- `src/modules/locales/domain/translation-drafts.ts`: it is a domain neighbor in the dependency graph. The file content does not show how the two connect.

## Notes
- Add new enums with a named re-export from `@api` (`export { X } from '@api'`). Do not copy the values locally, so they stay in sync with the generated API.
