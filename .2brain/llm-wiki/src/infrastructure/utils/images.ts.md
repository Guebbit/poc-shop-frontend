---
source: src/infrastructure/utils/images.ts
generated_at: 2026-12-14T10:03:12.351450+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/images.ts

## Purpose
Answers one question for `<img src>`: given a record's `imageUrl` or `thumbnailUrl`, what URL should the browser fetch? Server-relative paths returned by the API are resolved against the API origin, and a bundled placeholder is provided for records with no image.

## Key elements
- `resolveImageUrl(source?)` — returns `undefined` for empty/nullish input, which signals the caller to show the placeholder. Returns the input unchanged if it is already self-contained: it has a URL scheme such as `https:`, `blob:` or `data:`, or it starts with `//`. Otherwise it prefixes the API origin to the path.
- `placeholderImageUrl()` — returns the constant same-origin path `/images/no-image-placeholder.svg`, served from the bundled asset `public/images/no-image-placeholder.svg`.
- `isSelfContained` (private) — regex test for a scheme or `//` prefix. Such sources are never rewritten.

## Relationships
- No graph neighbors are listed for this file.
- Imports `instance` (the axios instance) from `@/infrastructure/http/client.ts` and reads its `defaults.baseURL` as the API origin prefix.

## Notes
- The prefix comes from the axios instance rather than `import.meta.env`. It therefore follows the client, including the e2e shard runner's runtime `__APP_CONFIG` override, which a build-time env read cannot see.
- If `baseURL` is empty (API served behind the same origin), the path is returned with a single leading `/`. This avoids producing `//`, which a browser would read as a scheme-relative host.
- With a base URL, trailing slashes on the base and leading slashes on the path are trimmed, then the two are joined with a single `/`.
- Without this resolution, a relative path like `/images/<hash>.png` resolves against the frontend origin. When `VITE_API_URL` points at another host and there is no dev proxy, this gives broken images.
- Callers are expected to treat an `undefined` result from `resolveImageUrl` as "use `placeholderImageUrl()`". The two functions are not chained automatically.
- The placeholder is a bundled vector rather than a third-party fetch. Its path is centralized in one function so it can be changed in one place.
