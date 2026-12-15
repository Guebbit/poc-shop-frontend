---
source: tests/unit/infrastructure/utils/images.spec.ts
generated_at: 2026-12-14T14:50:58.258452+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/images.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/utils/images.ts`. They pin down how image `src` values are produced, chiefly that server-relative paths returned by the API get prefixed with the API origin. Without the prefix, images silently fail to render when the API is on a different origin. The file's header notes that e2e tests missed this because they asserted on the `src` attribute string, not on an image actually loading.

## Key elements
- **`originalBaseUrl`**: captures the axios instance's default base URL at load time. `afterEach` restores it.
- **`beforeEach`**: sets the axios base URL to `https://api.example.test`.
- **`describe('resolveImageUrl')`** covers these cases:
  - Prefixes an API-returned path (e.g. `/images/abc.png`) with the API origin.
  - Joins with exactly one slash whether or not the base has a trailing slash or the path a leading one. A leading `//` would be read by a browser as a host.
  - Leaves already-fetchable sources untouched: `http(s)://`, protocol-relative `//`, `data:` and `blob:` URLs.
  - Returns `undefined` for `undefined`, `null` and `''`, which is the signal to use the placeholder.
  - With an empty base URL (same-origin deployment), returns a rooted path, adding the leading `/` if it is missing.
- **`describe('placeholderImageUrl')`**: asserts it returns the bundled same-origin asset path `/images/no-image-placeholder.svg`.

## Relationships
- Tests `resolveImageUrl` and `placeholderImageUrl` from `@/infrastructure/utils/images`.
- Imports `instance` from `@/infrastructure/http/client` and mutates its base URL, because that is where `resolveImageUrl` reads it.

## Notes
- The base URL is set directly on the axios instance instead of stubbing env vars. This also covers the e2e runner's runtime override, which a build-time env read would not see.
- `thumbnailUrl` goes through `resolveImageUrl` like `imageUrl`, so there is no separate thumbnail helper to test.
