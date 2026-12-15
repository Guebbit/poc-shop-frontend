---
source: src/infrastructure/utils/same-origin-path.ts
source_sha256: 15ab926f61a0fee435fa45757236b94ab5b40bd3556c25342c8802114df16577
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:03:55.214514+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/same-origin-path.ts

## Purpose
Provides the single check a sign-in screen runs before following a `?continue=` query value: is it a relative path on this site? It lives in a shared utility so every sign-in module applies the same rule. It guards against open-redirect and phishing links built around `?continue=`.

## Key elements
- `isSameOriginPath(value: unknown): value is string`: a type guard that returns `true` only for a single string whose path resolves to itself on this origin.
  - Rejects non-strings, such as the `string[]` vue-router produces for a repeated `?continue=a&continue=b`.
  - Rejects strings that don't start with `/`.
  - Rejects values that `URL.canParse` can't parse.
  - Resolves the value with `new URL(value, placeholder)`. It requires the resolved origin to equal the placeholder origin and the resolved `pathname` to equal the input's path. The input's path is everything before the first `?` or `#`.
- `SAME_ORIGIN_PLACEHOLDER` (module-private, `http://same-origin.invalid`): a stand-in base origin. A value that resolves to a different origin has left the site.

## Relationships
No graph neighbors. The file has no imports and uses only the built-in `URL` API.

## Notes
- It blocks three attack shapes:
  - Protocol-relative URLs: `//evil.example` and `/\evil.example`, where the backslash is read as a slash.
  - Dot-segment tricks: `/..//evil.example` resolves to `//evil.example`.
  - Array-valued query params that an unguarded `as string` cast would pass to `router.push`.
- Using WHATWG URL parsing matches what a browser does. A plain prefix check can't see tab and newline stripping, backslash handling or dot-segment removal.
- The query and hash are not validated. They are kept as given, because only the path decides where the browser lands.
- The path must survive resolution unchanged, so any path that normalizes differently, such as one containing `..` segments, returns `false`.
