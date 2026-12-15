---
source: src/infrastructure/utils/use-link-token.ts
source_sha256: 84c8899c9e54eb5d8c00a7a6c3c96dcefaabf1d809b67cd9dba4e52e1784b0d0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:04:46.749705+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-link-token.ts

## Purpose
Helpers for a one-time token carried in the URL fragment (`#token=…`) of a mailed link. A fragment is never sent to a server, so it avoids access logs, proxy logs and `Referer` headers. The remaining exposure is the tab's own history and telemetry, which this file closes by stripping the fragment after the token is read.

## Key elements
- `readLinkToken(route)`: returns the `token` value from `route.hash`, or `''` if absent. It parses with `URLSearchParams`, so the value is percent-decoded. It is meant to be called synchronously before mount, to seed form state.
- `isAnchorHash(hash)`: reports whether a hash is a real in-page anchor (`#section`). It is not an anchor for `''` or for any hash containing `=`, which marks a key/value fragment such as a credential. A key/value fragment is not a valid id selector, so scrolling to it would throw a `querySelector` syntax error.
- `useLinkTokenCleanup(route, router)`: a composable that registers an `onMounted` hook. The hook calls `router.replace({ path: route.path, hash: '' })`, replacing the current entry with the same path and no fragment.

## Relationships
No graph neighbors. It depends only on `vue` (`onMounted`) and the `vue-router` types `Router` and `RouteLocationNormalizedLoaded`.

## Notes
- Call order matters. Read the token with `readLinkToken` first, because `router.replace` clears only the URL and not the caller's copy.
- The cleanup uses `replace`, not `push`, so going back never returns to a URL carrying a spent token.
- It replaces by `path`, not route `name`, so the locale prefix and dynamic segments are kept.
- Cleanup runs on mount, before the form submits, so the exchange request is sent with an already-clean URL.
- The `router.replace` promise is deliberately not awaited. An eslint-disable comment notes that failures are reported through the router's error handler.
- `isAnchorHash` is meant for scroll or anchor handling, so credential fragments are never treated as selectors.
