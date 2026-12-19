---
source: tests/unit/infrastructure/utils/images.spec.ts
source_sha256: 15cffa7dd398dcc548d8f4479302dcddc21e2b394ec176acf3b034354aa5eb29
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:23:11.009825+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/images.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/utils/images.ts`, which decides what goes in an image `src`. The main focus is `resolveImageUrl`. It replaced behavior that looked correct but rendered nothing when the API is on a different origin. The API returns server-relative paths, and a browser can't load those from another origin. The e2e suite missed this because it asserted on the `src` attribute string, not on whether the image loaded.

## Key elements
- **`beforeEach` / `afterEach`**: set `instance.defaults.baseURL` to `https://api.example.test` for each case, then restore the original value.
- **`resolveImageUrl` tests**:
  - Prefixes an API-returned path with the API origin.
  - Joins with exactly one slash. A trailing slash on the base and a missing leading slash on the path are both handled. A doubled `//` matters because browsers read a leading `//` as a host.
  - Leaves already-fetchable sources unchanged: `https:`, `http:`, protocol-relative `//`, `data:` and `blob:` URLs.
  - Returns `undefined` for `undefined`, `null` and `''`. This is what selects the placeholder.
  - With an empty `baseURL` (app and API on the same origin), returns a rooted path.
- **`placeholderImageUrl` test**: returns the same-origin bundled placeholder SVG asset.

## Relationships
- Imports `instance` from `@/infrastructure/http/client` and writes `baseURL` on it directly. This is where `resolveImageUrl` reads the base URL from, including the e2e runner's runtime override, which a build-time env read can't see.
- Tests `resolveImageUrl` and `placeholderImageUrl` from `@/infrastructure/utils/images`.

## Notes
- `thumbnailUrl` uses the same `resolveImageUrl` path as `imageUrl`, because the backend gives it a server-relative path too. There is no separate thumbnail helper to test.
- The base URL is set on the axios instance, not through env stubbing. Keep it that way when adding cases.
