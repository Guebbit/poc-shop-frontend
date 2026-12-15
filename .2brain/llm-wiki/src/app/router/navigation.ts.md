---
source: src/app/router/navigation.ts
source_sha256: e28af231b3077e6533191324b9579662a6e8f3ee7b61a97eb2a7d65ad3b61a72
context_sha256: 57c1e8633897e978758e757efb51629a760929effc3bcb98c4fae9da409a723e
generated_at: 2026-12-14T09:53:24.139880+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/navigation.ts

## Purpose
Defines the sign-in and sign-up route names and helpers that build router locations carrying a `?continue=` query, so a visitor can be sent back to where they were headed after authenticating. The route names are plain strings because the account module that declares them may be absent from a given build, so callers check `router.hasRoute` first.

## Key elements
- `SIGN_IN_ROUTE_NAME` (`'Login'`) and `SIGN_UP_ROUTE_NAME` (`'Signup'`): names of routes declared by the account module. They are not type-checked.
- `returnPathOf(route)`: decides which path an app-bar "Log in" / "Sign up" link should remember.
  - On `Home` it returns `undefined`.
  - On a non-auth page it returns `route.fullPath`.
  - On an auth page it returns that page's own `?continue=` if it is a string, otherwise `undefined`.
- `loginContinueTo(path, locale?)`: location for the sign-in route, with `?continue=`.
- `signUpContinueTo(path, locale?)`: location for the sign-up route, with the same `?continue=`.
- `signInLocation(router, path, locale?)`: returns `loginContinueTo(...)` if `router.hasRoute(SIGN_IN_ROUTE_NAME)`. Otherwise it returns a `Home` location, keeping `locale` if one was given.
- `readLocaleParameter({ params })`: returns `params.locale` only if it is a string, so a repeated (array) param is not turned into a comma-joined string. Otherwise it returns `undefined`.
- Internal `authContinueTo(name, path, locale?)` builds the location. It sets `params: { locale }` only when a locale is given. It omits `query.continue` when `path` is `undefined` or contains `'error'`.

## Relationships
- Neighbor `src/app/router/index.ts` sits in the same router folder. Nothing in this file's content shows how the two interact.
- `readLocaleParameter` takes `Pick<RouteLocationNormalized, 'params'>` from `vue-router` (type import only).

## Notes
- This file does not validate the continue path. The landing side's `isSameOriginPath` (in `src/infrastructure/utils/same-origin-path.ts`) accepts only same-origin relative paths.
- `returnPathOf` skips `Home` on purpose. Carrying it would override the saved-locale landing of a sign-in module that has one.
- On an auth page, `returnPathOf` never returns the sibling auth page. Doing so could send an authenticated visitor to a guests-only route.
- The error-page filter is a substring check (`path.includes('error')`), so any path containing "error" loses its `continue`.
- Pushing to an unregistered route aborts the navigation silently, which is why `signInLocation` falls back to `Home`.
- `loginContinueTo` and `signUpContinueTo` do not check `hasRoute` themselves. Only `signInLocation` does.
