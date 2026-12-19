---
source: tests/unit/infrastructure/utils/use-link-token.spec.ts
source_sha256: 7798bae49deaf400252b8405236f2ea308d5ab62e92298107eddad63236dc55c
context_sha256: 159984057f9844fca37dbd6aaf7afaabc64d951a6c022b5635045f60decf94c8
generated_at: 2026-12-19T12:24:34.839931+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-link-token.spec.ts

## Purpose
Unit tests for the `readLinkToken`, `isAnchorHash` and `useLinkTokenCleanup` helpers from `src/infrastructure/utils/use-link-token.ts`. They cover the one-time token that a mailed link carries in its URL fragment: how it is read, how it is told apart from a plain in-page anchor, and that cleanup removes the fragment from the URL without adding a history entry.

## Key elements
- **`noRender`**: render function that returns `null`. The probe component only needs `setup` to run.
- **`routeWith(hash)`**: builds a stubbed `RouteLocationNormalizedLoaded` with path `/en/password-reset/confirm` and the given `hash`, using `asStub`.
- **`describe('readLinkToken')`**:
  - Reads `abc123` from `#token=abc123`.
  - Percent-decodes the value, so `#token=a%2Fb%26c%3Dd` becomes `a/b&c=d`.
  - Returns `''` when the hash is empty or has no token (`#section`).
- **`describe('isAnchorHash')`**:
  - `#details` returns true.
  - `#token=abc` and `''` return false.
- **`describe('useLinkTokenCleanup')`**:
  - Mounts a `Probe` component (built with `defineComponent`) that calls `useLinkTokenCleanup(route, router)` in `setup`.
  - Asserts that `router.replace` is not called before mount.
  - Asserts that after mount it is called with `{ path: '/en/password-reset/confirm', hash: '' }`.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` (`../../../support/stub`). It uses it to build partial `RouteLocationNormalizedLoaded` and `Router` objects, so no real router is needed.

## Notes
- The cleanup test relies on mounting. It checks that `replace` is not called before mount and is called afterwards.
- The cleanup test only checks the `replace` call arguments. It does not check history behavior beyond the use of `router.replace`, which the file's header comment ties to "no new history entry".
- The router stub provides only `replace`, which resolves to `undefined`.
