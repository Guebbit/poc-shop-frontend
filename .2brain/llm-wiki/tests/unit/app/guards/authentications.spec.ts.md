---
source: tests/unit/app/guards/authentications.spec.ts
source_sha256: bb5161147fab5d5f4d4a3849fd5c11d404155268ff3851f9a465f069a2660931
context_sha256: 159984057f9844fca37dbd6aaf7afaabc64d951a6c022b5635045f60decf94c8
generated_at: 2026-12-14T14:37:32.603459+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/guards/authentications.spec.ts

## Purpose
Vitest unit tests for `enforceRouteAccess` from `@/app/guards/authentications`. They cover the guard's own decision logic: whether a navigation is allowed, redirected to `Login`, or redirected to `Home`, and which toast message is shown. The session, Pinia, toolkit and i18n layers are mocked, so CASL itself is not exercised.

## Key elements
- **`addMessageMock`**: spy standing in for the toolkit's `useNotificationsStore().addMessage`. The tests assert on the toast keys it receives.
- **`held`**: a `Set<string>` of `"action subject"` strings. The mocked `useSessionStore().can(action, subject)` answers from it.
- **`visitorStanding`**: `{ isAuth: ref(false) }`, returned by the mocked `storeToRefs`. It is the sign-in flag.
- **Module mocks**:
  - `@/infrastructure/session`
  - `pinia`
  - `@guebbit/vue-toolkit`
  - `@/i18n`: `translate` is the identity function, so assertions see the dictionary keys.
- **`route(access?, can?)`**: builds a `RouteLocationNormalized` stub via `asStub`. It has `fullPath: '/en/target'`, `params.locale: 'en'`, and optional `meta.access` and `meta.can`.
- **`routerWithLogin` / `routerWithoutLogin`**: minimal routers exposing only `hasRoute`. The first resolves just `Login`. The second resolves nothing, which models a build without the `account` module.
- **`describe('enforceRouteAccess')`**: `beforeEach` clears mocks, sets `isAuth` to false and empties `held`. The cases are:
  - **No `access` meta**: the navigation is allowed and no toast is shown.
  - **Guest on an `'auth'` route**: toast `navigation.error-not-logged` and a redirect to `Login` with `params.locale` and the blocked path (`/en/target`) as the continue target. If no `Login` route exists, it redirects to `Home` with the same toast.
  - **Authenticated visitor without the required rule on an `'auth'` route**: toast `navigation.error-forbidden` and a redirect to `Home` with no continue target.
  - **`'open'` routes**:
    - A guest passes with no toast.
    - A signed-in visitor lacking the `can` rule is sent `Home` with `error-forbidden`.
  - **`'guest'` routes**: an authenticated visitor is sent `Home` with `navigation.error-already-logged`.
  - **Rule matching**: holding the rule lets the visitor through. A different action on the same subject (`read` vs `display`/`update` on `Note`) is refused.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to cast the partial route object to `RouteLocationNormalized`.
- Tests `enforceRouteAccess` and the `RouteAccess` / `RoutePermission` types from `@/app/guards/authentications`.

## Notes
- The first line, `// requires-module: notes`, marks the spec as depending on the `notes` module.
- The `can` permission is a `[action, subject]` tuple. The mock matches it as the string `"action subject"`.
- Redirects are `{ name, params: { locale } }` objects. The `Login` redirect additionally carries the original `fullPath`, which one test checks by stringifying the result.
- The guard receives a router stub rather than the real router, and calls only `hasRoute` on it.
