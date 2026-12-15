---
source: tests/unit/infrastructure/utils/use-link-token.spec.ts
generated_at: 2026-12-14T14:52:51.447567+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-link-token.spec.ts

## Purpose
Vitest unit spec for the one-time-token helpers in `src/infrastructure/utils/use-link-token.ts`. It covers how a token is read from the URL fragment of a mailed link, how a key/value fragment is distinguished from a real in-page anchor, and that the cleanup removes the fragment from the URL without adding a history entry.

## Key elements
- `noRender` — render function returning `null`, so the probe component only needs `setup` to run.
- `routeWith(hash)` — builds a stubbed `RouteLocationNormalizedLoaded` with path `/en/password-reset/confirm` and the given hash.
- `describe('readLinkToken')`
  - Reads `#token=abc123` as `abc123`.
  - Decodes percent-encoding: `#token=a%2Fb%26c%3Dd` becomes `a/b&c=d`.
  - Returns `''` for an empty hash or a hash with no token (`#section`).
- `describe('isAnchorHash')`
  - `true` for `#details`.
  - `false` for `#token=abc` and for `''`.
- `describe('useLinkTokenCleanup')`
  - Mounts a `Probe` component (built with `defineComponent`) that calls `useLinkTokenCleanup(route, router)` in `setup`.
  - Before mount, `router.replace` has not been called.
  - After mount, `router.replace` has been called with `{ path: '/en/password-reset/confirm', hash: '' }`.

## Relationships
- `tests/support/stub.ts` supplies `asStub`, which casts partial objects to `RouteLocationNormalizedLoaded` and `Router`. The tests therefore don't need full vue-router objects.
- Imports `isAnchorHash`, `readLinkToken` and `useLinkTokenCleanup` from the module under test, `src/infrastructure/utils/use-link-token.ts` (imported via the `@/` alias).
- Uses `mount` from `@vue/test-utils` to run the composable inside a component lifecycle.

## Notes
- The cleanup uses `router.replace` rather than a push, which is how the "no new history entry" requirement is met.
- The cleanup is verified to run only after the component is mounted, not when `useLinkTokenCleanup` is called.
- The router stub implements only `replace`, mocked with `vi.fn().mockResolvedValue(undefined)`.
