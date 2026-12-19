---
source: src/kernel/route-access.ts
source_sha256: 3454d09bd4123e97cb0b9fb5ee0046a5c48e42e8e21622b1c170ce121a700226
context_sha256: 2ba20eefc19a56066f356e92784e824eee334b53a5d165be9b1141ca10bbf7e7
generated_at: 2026-12-19T11:06:34.373618+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/route-access.ts

## Purpose
Holds the single access rule that decides whether a visitor may enter a route. It lives in the kernel because four callers ask the same question: the router guard, the nav, the History link, and the audit link for the api-keys revoke question. Using one expression means they cannot disagree.

## Key elements
- **`canAccess(meta, visitor): boolean`** is the only export.
  - `meta` is `Pick<RouteMeta, 'access' | 'can'>`. `access` is the standing requirement. `can` is a `[action, subject]` permission tuple.
  - `visitor` is `{ isAuth, can }`. `can(action, subject)` is the session store's rule check.
  - It returns `true` when the route may be entered and its link shown.

Evaluation order:
1. `access: 'guest'` returns `!isAuth`.
2. `access: 'auth'` with an anonymous visitor returns `false`.
3. `access: 'open'` with an anonymous visitor returns `true`. `meta.can` is not consulted.
4. With no `meta.can`, it returns `true`. Both fields absent means the route is public.
5. Otherwise it returns `isAuth && visitor.can(meta.can[0], meta.can[1])`.

## Relationships
- It imports `RouteMeta` from `vue-router`, and `PermissionAction` and `PermissionSubject` from `@/infrastructure/session`. These are type-only imports.
- `docs/understand/security.md` and `docs/understand/sitemap.md` are graph neighbors. They are documentation pages on the same topics, not code dependencies.

## Notes
- Allowing and showing share one rule. The router calls it through `enforceRouteAccess` to decide whether to allow a page, and `AppNavigation` calls it directly to decide whether to show a link. When these were two separate lists, a change to one produced either a visible link that bounced you or a reachable page with no link.
- `meta.can` implies a session. Rules come from the server for an identified caller, so an anonymous visitor is refused before abilities are checked. The exception is `access: 'open'`, which lets the anonymous through and applies `meta.can` only to signed-in visitors.
- If `access` is `'open'` and the visitor is signed in, the check falls through to `meta.can`.
- A staff screen should require the staff action (e.g. `['display', 'Order']`). A customer holding only `read:Order` does not satisfy it.
