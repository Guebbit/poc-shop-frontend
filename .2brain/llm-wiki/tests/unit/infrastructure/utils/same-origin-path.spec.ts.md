---
source: tests/unit/infrastructure/utils/same-origin-path.spec.ts
generated_at: 2026-12-19T12:23:30.820525+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/same-origin-path.spec.ts

## Purpose
Unit tests for `isSameOriginPath`, the check applied to a `?continue=` value to decide whether a sign-in screen may redirect to it. The file lists the path shapes that must be accepted and the open-redirect or phishing shapes that must be refused.

## Key elements
- **`describe('isSameOriginPath')`** is the only suite. It has two table-driven `it.each` blocks.
- **Accepted paths** must return `true`:
  - `/en/notes`
  - `/en/notes?page=2#top`
  - `/`
  - `/products?category=x#top`
  - `/products?q=o'neil`
  - `/products#top`
  - `/en/notes?next=//x`. A `//` inside the query string is allowed.
- **Refused values** must return `false`:
  - An array, which is what a repeated query param gives, and `undefined`.
  - A protocol-relative URL (`//evil.example`) and an absolute URL (`https://evil.example/phish`).
  - A path with no leading slash (`en/notes`).
  - Backslashes that a browser reads as slashes, including one after a dot segment (`/.\/evil.example`).
  - Dot segments that resolve to `//evil.example`, such as `/..//evil.example` and `/a/../..//evil.example`, and the percent-encoded form `/%2e%2e//evil.example`.
  - A tab or newline that a browser strips (`/\t/evil.example`, `/\n/evil.example`).
  - `/a/../b`. Dot segments that only change the path are still refused.

## Relationships
The graph lists no neighbors for this file. It imports `isSameOriginPath` from `@/infrastructure/utils/same-origin-path.ts`, which is the only module it tests.

## Notes
- The function takes an unknown-typed value (the tests pass arrays and `undefined`), so it has to handle non-string input itself.
- The refuse cases are named after the attack technique, so a new bypass should be added as a new named row.
- `/a/../b` shows that the check refuses any path containing dot segments, not only ones that escape the origin. It does not normalize the path and then accept it.
