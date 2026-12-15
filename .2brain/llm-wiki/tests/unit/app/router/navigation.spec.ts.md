---
source: tests/unit/app/router/navigation.spec.ts
source_sha256: 47ae39231306f9b9df9a5c150ecaae17ca4fd7a92a391d094b5d1fe688ee5f2a
context_sha256: 3d0d447f0f51a40ca441e3c78ab9505e1d50054ff882c8e4a49d7f872b93a0ea
generated_at: 2026-12-14T14:40:04.223108+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/router/navigation.spec.ts

## Purpose
Unit tests for the helpers in `src/app/router/navigation.ts`. The file exists mainly to pin the `loginContinueTo` branch that was previously exercised only incidentally by guard specs: a visitor sent to login should be returned to their target, except when that target is an error page.

## Key elements
- **`loginContinueTo`** – builds a `Login` route location with `params: { locale }` and `query: { continue }`.
  - Omits `continue` for any path containing `error`. The check is `includes`, so nested paths like `/en/admin/error/500` are covered, and a test guards against tightening it to `startsWith`.
  - With no locale, `params` is `undefined` rather than `{}`, because an empty params object makes vue-router resolve a locale-less `Login` that the `/:locale` parent cannot match.
- **`signUpContinueTo`** – the same behaviour for the `Signup` route, including omitting `continue` for error pages and for `undefined` targets.
- **`returnPathOf`** – picks the path the app bar's auth links should remember.
  - An ordinary route returns its `fullPath`.
  - `Home` returns `undefined`.
  - `Login` and `Signup` return their own `continue` query, or `undefined` if it is absent or an array (a repeated param). This stops one auth link from remembering its sibling.
- **`signInLocation`** – returns `loginContinueTo(...)` if the router has `SIGN_IN_ROUTE_NAME`. Otherwise it returns a `Home` location, with `params` omitted when there is no locale.
- **`readLocaleParameter`** – returns the `:locale` param. Returns `undefined` when it is missing or an array.
- **`routerWith(names)`** – local test helper that stubs a router exposing only `hasRoute`.

## Relationships
`src/modules/shop-tasks/tests/notices.spec.ts` is listed as a graph neighbor. This file shows no direct import of it or interaction with it. The only import is `@/app/router/navigation`.

## Notes
- The route name `Login` is owned by the account module and is not type-checked. The `signInLocation` fallback keeps the shell working in a build without a sign-in route. Without it, a 401 would push to an unresolvable route and abort the navigation.
- Tests use `toEqual`, so a key explicitly set to `undefined` (such as `params`) is treated as equal to a missing key.
