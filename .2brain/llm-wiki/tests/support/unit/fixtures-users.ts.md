---
source: tests/support/unit/fixtures-users.ts
source_sha256: a8f8faf89e8f3ec35bebb450fa9fc5f5c73e065c4c1c0fe1c8678f7d9345e304
context_sha256: 1b5a3657906f885107bf3a2c65d0aaa3447305876ca847a3a240c2dfc9de4953
generated_at: 2026-12-14T14:33:09.833866+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fixtures-users.ts

## Purpose
Typed test-fixture factories for the `users` module's contract entities: `User` and its `UserActions` permission flags. Values are validated against the generated `GetUserByIdResponse` schema, so an override the contract rejects fails at the factory instead of in a spec. The file is tagged `// requires-module: users` and is deleted together with the module.

## Key elements
- `NO_USER_ACTIONS`: a `UserActions` with all eight flags `false` (`update`, `assignRole`, `revokeRole`, `delete`, `hardDelete`, `restore`, `activate`, `deactivate`).
- `ALL_USER_ACTIONS`: the same flags, all `true`.
- `userActionsOf(allowed)`: spreads `allowed` over `NO_USER_ACTIONS`, giving a complete `UserActions` with only the named flags `true`.
- `aUser(overrides?)`: builds a `User` with defaults `id: '1'`, `email: 'ada@example.com'`, `username: 'ada'` and `actions: NO_USER_ACTIONS`, then applies `overrides`. It passes the result through `contractBody<User>(GetUserByIdResponse, …)`.

## Relationships
- Depends on `orval-fixture-schema.ts` for `contractBody`, which does the schema check. The factory returns the original object, not the parsed copy.
- Depends on `GetUserByIdResponse` from `@api/schemas` and on the `User` and `UserActions` types from `@types`.
- Used by specs in the users module (`store`, `user-access-dialog`, `user-create-view`, `user-edit-view`, `user-target-view`, `user-view`, `users-list-view`) and by the orders specs `order-create-view` and `use-account-picker`.
- Also used by `tests/unit/app/forget-viewer-queries.spec.ts` and `tests/unit/support/fixtures.spec.ts`.

## Notes
- `aUser` takes `Partial<User>`. An override that is shallow, such as a custom `actions`, replaces the default object entirely. Use `userActionsOf(...)` to build it.
- Because the file is gated on the `users` module, any spec that imports it depends on that module being present.
