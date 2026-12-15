---
source: src/kernel/route-access.ts
source_sha256: 3454d09bd4123e97cb0b9fb5ee0046a5c48e42e8e21622b1c170ce121a700226
context_sha256: 3e677baab399c93fae182d0dfd07902c29cbc242970b693ce4f5c673a12c5424
generated_at: 2026-12-14T10:06:25.456309+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/route-access.ts

## Purpose
Defines the single access rule that decides whether a visitor may enter a route. It lives in the kernel because four callers ask the same question: the router guard, the navigation, the History link, and the audit link for the api-keys revoke question. Using one expression means none of them can disagree.

## Key elements
- `canAccess(meta, visitor): boolean` is the only export.
  - `meta` is `Pick<RouteMeta, 'access' | 'can'>`. `access` is the standing requirement and `can` is a `[action, subject]` permission pair.
  - `visitor` is `{ isAuth, can }`, where `can(action, subject)` is the session store's rule check.
  - Returns `true` when the route may be entered and its link shown.

Evaluation order:
1. `access: 'guest'` returns `!isAuth`.
2. `access: 'auth'` with an anonymous visitor returns `false`.
3. `access: 'open'` with an anonymous visitor returns `true`.
4. No `meta.can` returns `true`, so a route with neither field is public.
5. Otherwise it returns `isAuth && visitor.can(meta.can[0], meta.can[1])`.

## Relationships
- Imports the `RouteMeta` type from `vue-router` and the `PermissionAction` and `PermissionSubject` types from `@/infrastructure/session`. These are type-only imports.
- The router guard calls it to decide whether to *allow* a page, and `AppNavigation` calls it directly to decide whether to *show* the link.
- The neighbor docs (`docs/understand/domain-layer.md`, `docs/understand/security.md`, `docs/understand/sitemap.md`) are in the dependency graph. Their content is not visible here, so no specific interaction is described.

## Notes
- The `access` and `can` halves are ANDed. `meta.can` implies a session, so an anonymous visitor is refused before abilities are consulted.
- `access: 'open'` is the exception. Anonymous visitors pass without a `can` check. Once signed in, `meta.can` is still enforced.
- A staff screen should ask the staff action (for example `['display', 'Order']`). A customer holding only `read:Order` does not satisfy it.
- Keeping guarding and rendering on one function prevents two failure modes. One is a visible link that bounces the visitor. The other is a reachable page with no link to it.
