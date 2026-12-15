---
source: src/modules/notifications/composables/use-notification-link.ts
source_sha256: 019347cb79cfbeb825dc9923d6fb9c0955635a19110ceac883e8369babbb0b3b
context_sha256: 5c4bc5d4b5f6355579aac4c691a3858dcca5e3fc7b6e8960d96e0b547f011e05
generated_at: 2026-12-14T11:40:26.159724+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/composables/use-notification-link.ts

## Purpose
A composable that turns a notice's target into a router link, and is the single place where that resolution happens. It returns a link only when this build ships the target screen and the current session may open it. That way a notification row never links somewhere the reader would be refused, for example after losing a role since the notice arrived.

## Key elements
- `useNotificationLink()` is the only export. Call it from a component's `setup`. It returns a function `(target?: NoticeTarget) => RouteLocationRaw | undefined`.
- The returned function does two things. It resolves the target to a locale-prefixed location (`located`). It then checks the resolved route's `meta.can` against the session, and returns `undefined` if the session lacks the permission.
- `located` (internal) handles two target shapes:
  - **Named target** (`{ route, params }`): goes through `linkIfRouted`, which guards with `hasRoute`. The result is wrapped with `routerLinkI18n`.
  - **Path target** (`{ path }`): the path is run through `routerLinkI18n`, then `router.resolve` is called on it. The link is accepted only if something matched and no matched record's path contains `catchAll`.

## Relationships
- **`src/modules/notifications/notice-registry.ts`**: supplies the `NoticeTarget` type, which is either a `{ path }` or a `{ route, params }` shape.
- **`src/modules/notifications/components/NotificationsBell.vue`** and **`src/modules/notifications/index.ts`**: neighbors in the dependency graph. The file's own code does not show how they use it.
- **`src/modules/notifications/tests/use-notification-link.spec.ts`**: the spec for this composable.

## Notes
- Besides the neighbors above, the file imports `useRouter` from `vue-router`, `routerLinkI18n` (adds the locale prefix), `linkIfRouted`, and `useSessionStore`, whose `can(...)` answers the route's permission.
- Path targets are resolved in their **string** form, because a `{ path }` object would drop the query.
- A path that only matches a catch-all route counts as an unshipped screen and yields `undefined`.
- The permission check reads `meta.can` as a tuple and calls `session.can(required[0], required[1])`. A route with no `meta.can` is always allowed.
- A missing target, an unrouted target, and a permission failure all return `undefined`. Callers cannot tell these cases apart.
