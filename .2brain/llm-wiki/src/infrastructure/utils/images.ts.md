---
source: src/infrastructure/utils/images.ts
generated_at: 2026-12-19T11:05:08.399569+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/images.ts

## Purpose
Turns the image paths an API record carries (`imageUrl` or `thumbnailUrl`) into something `<img src>` can use. It resolves server-relative paths to absolute URLs on the API host, and it supplies a bundled placeholder for records that have no image. Both functions answer the same question: what does `<img src>` get?

## Key elements
- **`resolveImageUrl(source?: string | null): string | undefined`**
  - Returns `undefined` for empty or missing input. That tells the caller to show the placeholder.
  - Returns the input unchanged if it is already self-contained: an absolute URL with a scheme, a scheme-relative `//…` URL, or a `blob:`/`data:` URL.
  - Otherwise treats the input as a path on the API host and prefixes it with the HTTP client's configured base URL. It strips trailing slashes from the base and leading slashes from the path before joining them.
  - If no base URL is configured, it returns the path with a single leading `/`.
- **`placeholderImageUrl(): string`** returns the constant same-origin path `/images/no-image-placeholder.svg`. The file's comments say this is served from the bundled asset `public/images/no-image-placeholder.svg`, not a third-party fetch.
- **`isSelfContained`** (private) is the regex check that decides whether a source is left alone.

## Relationships
This file has no dependency-graph neighbors. Its only import is `instance` from the HTTP client module, and it reads just the `defaults.baseURL` setting from it, so `resolveImageUrl` follows whatever base URL that client is configured with.

## Notes
- Without the prefix, the browser resolves API-relative paths such as `/images/<hash>.png` against the frontend origin. When `VITE_API_URL` points at a different host and there is no dev proxy, this yields broken images.
- The base URL is read from the axios instance, not `import.meta.env`. This lets it follow runtime overrides such as the e2e runner's `__APP_CONFIG`.
- The empty-base branch guarantees a single leading slash. Joining onto an empty prefix would otherwise produce `//`, which browsers read as a scheme-relative host.
- The placeholder is wrapped in a function so the stand-in image can be changed in one place.
- The comments mention `LazyImage` and the OpenAPI `ImageUrl` type for context. Nothing in this file imports them.
