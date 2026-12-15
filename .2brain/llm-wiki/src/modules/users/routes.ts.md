---
source: src/modules/users/routes.ts
source_sha256: 630f01a5535fae657f3f14d55a21f8f178f7c9fbb112b439617f79cd2cc6e3da
context_sha256: 7cdbb7a19a4d4366daf05e35177e6ee8824e00bc525355affc2067e204ad3593
generated_at: 2026-12-14T13:06:14.462494+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/routes.ts

## Purpose
Route table for the users module. It declares the vue-router records for listing, creating, viewing and editing users. Each record pairs a path with a lazy-loaded view and a `meta.access` level that the router guard enforces.

## Key elements
- **Default export**: an array of `RouteRecordRaw` records, checked with `satisfies RouteRecordRaw[]`. The module registry mounts them.
- **`UsersList`** (`users`): lazy-loads `src/modules/users/views/UsersList.vue`. Requires `read` on `User`.
- **`UserCreate`** (`users/create`): lazy-loads `src/modules/users/views/UserCreate.vue`. Requires `create` on `User`.
- **`UserTarget`** (`users/:id`): lazy-loads `src/modules/users/views/UserTarget.vue` and passes `:id` as a prop (`props: true`). Requires `read` on `User`.
- **`UserEdit`** (`users/:id/edit`): lazy-loads `src/modules/users/views/UserEdit.vue` and passes `:id` as a prop (`props: true`). Requires `update` on `User`.

## Relationships
- `src/modules/users/module.ts`: the module definition that sits beside this file. The doc comment says the routes are mounted under the app's module registry. The file doesn't show how `module.ts` consumes them.
- `src/modules/users/tests/routes.spec.ts`: the spec for this route table.

## Notes
- Every route has `meta.access: 'auth'`. The `meta.can` field is a `[action, subject]` pair, for example `['read', 'User']`.
- `meta.title` holds an i18n-style key such as `users-list-page.page-title`, not literal text.
- Paths are relative (no leading `/`), so the parent route or registry decides the full URL.
- Each view is loaded with a dynamic `import()`, so each ships as a separate chunk.
