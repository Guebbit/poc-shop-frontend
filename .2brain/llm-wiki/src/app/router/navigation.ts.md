---
source: src/app/router/navigation.ts
source_sha256: e28af231b3077e6533191324b9579662a6e8f3ee7b61a97eb2a7d65ad3b61a72
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:00:08.157828+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/router/navigation.ts

## Purpose
Defines the sign-in and sign-up route names, plus helpers that build router locations for them. A location can carry a `?continue=<path>` query so the user returns to where they were headed after authenticating. The route names are plain strings. The account module that declares those routes may be absent from a given build, so callers must check `router.hasRoute` first.

## Key elements
- `SIGN_IN_ROUTE_NAME` (`'Login'`) and `SIGN_UP_ROUTE_NAME` (`'Signup'`): untyped names of routes declared by a module. Nothing type-checks them.
- `authContinueTo` (internal): builds `{ name, params, query }` for an auth route.
  - It sets `params.locale` only when a locale is given.
  - It adds `query.continue` only when `path` is defined and does not contain `'error'`.
- `returnPathOf(route)`: picks the path to remember for an app-bar "Log in" / "Sign up" link.
  - On `Home` it returns `undefined`.
  - On a non-auth page it returns `route.fullPath`.
  - On an auth page it returns that page's own `query.continue` if it is a string, otherwise `undefined`.
- `loginContinueTo(path, locale?)`: an `authContinueTo` location for the sign-in route.
- `signUpContinueTo(path, locale?)`: an `authContinueTo` location for the sign-up route.
- `signInLocation(router, path, locale?)`: returns `loginContinueTo(...)` if `router.hasRoute(SIGN_IN_ROUTE_NAME)`. Otherwise it returns `{ name: 'Home', params }` with the locale if one was given.
- `readLocaleParameter(route)`: returns `params.locale` only if it is a string. Otherwise it returns `undefined`, so a repeated param is not joined into a comma-separated string.

## Relationships
- Imports only the `RouteLocationNormalized` type from `vue-router`, for `readLocaleParameter`.
- The route names refer to routes declared by the account module in `src/modules/`. This is not a code-level dependency.
- The landing side validates `?continue=` with `isSameOriginPath`. This file does no validation of its own.

## Notes
- On `Home`, `returnPathOf` returns `undefined` on purpose. A `continue` there would override the saved-locale landing of a sign-in module that has one.
- On an auth page, `returnPathOf` never returns the sibling auth page. Doing so could send an authenticated visitor to a guests-only route.
- `authContinueTo` drops `continue` for any path containing the substring `'error'`, so the user is not sent back to an error page.
- `signInLocation` falls back to Home because pushing to a nonexistent route aborts the navigation silently.
- `loginContinueTo` and `signUpContinueTo` do not check `hasRoute`. Only `signInLocation` does, and only for sign-in.
