---
source: tests/unit/app/route-permission-types.spec.ts
source_sha256: 0a84b24acc31d9f89dfe5cebc62824022474647713959360b49fbc5a2d307b86
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:39:27.607121+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/route-permission-types.spec.ts

## Purpose
A compile-time type test for `RoutePermission` (and, per its header comment, `can()`), imported from `@/app/guards/authentications`. It checks that a permission pair no declared rule carries is rejected by the type system. The file is marked `// requires-module: notes`.

## Key elements
- `describe('RoutePermission')` / `it('accepts a declared pair and refuses an undeclared one')`: the only test.
- `declared: RoutePermission = ['display', 'Note']`: a valid action/subject pair that must compile.
- `wrongAction` (`['ban', 'Note']`): carries `@ts-expect-error` because `ban` is not an action any rule carries on `Note`.
- `wrongSubject` (`['read', 'Noet']`): carries `@ts-expect-error` because `Noet` is not a declared subject.
- `expect([...]).toHaveLength(3)`: a runtime assertion that only keeps the variables in use.

## Relationships
- Imports only the type `RoutePermission` from `@/app/guards/authentications`. No other graph neighbors.
- The header comment says `can()` is covered by the same compile-time restriction, but this file only exercises `RoutePermission`.

## Notes
- The real assertions are the `@ts-expect-error` lines. Per the header comment, `vue-tsc` fails when one of them stops producing an error, so the check runs under type checking, not under Vitest's runtime.
- The runtime `toHaveLength(3)` assertion is trivially true and verifies nothing about the types.
- The `// requires-module: notes` marker on the first line suggests the test is tied to a `notes` module, but the file doesn't show how that marker is used.
