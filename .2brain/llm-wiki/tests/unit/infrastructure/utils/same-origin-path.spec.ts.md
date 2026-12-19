---
source: tests/unit/infrastructure/utils/same-origin-path.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:51:39.728732+00:00
=======
generated_at: 2026-12-19T06:41:03.825419+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/same-origin-path.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for `isSameOriginPath`, the check that decides whether a `?continue=` value is safe for a sign-in screen to redirect to. The suite documents the input shapes an attacker might use to build an open-redirect or phishing link, and asserts that only genuine same-origin paths are accepted.

## Key elements
- **`describe('isSameOriginPath')`**: the only suite. It imports `isSameOriginPath` from `src/infrastructure/utils/same-origin-path.ts` (via the `@/` alias) and uses Vitest's `it.each` for table-driven cases.
- **Accepted cases** (expect `true`): plain paths (`/en/notes`, `/`), paths with query and/or hash (`/en/notes?page=2#top`, `/products#top`), a query containing an apostrophe (`/products?q=o'neil`), and a path whose query contains `//` (`/en/notes?next=//x`).
- **Refused cases** (expect `false`), each labelled by attack shape:
  - A repeated param (an array of values) and a missing value (`undefined`).
  - A protocol-relative URL (`//evil.example`), an absolute URL, and a path with no leading slash.
  - A backslash that browsers treat as a slash (`/\evil.example`).
  - Dot segments that resolve to a protocol-relative URL (`/..//evil.example`, `/a/../..//evil.example`), including percent-encoded (`/%2e%2e//evil.example`) and backslash-after-dot-segment (`/.\/evil.example`) forms.
  - A tab or newline that browsers strip (`/\t/evil.example`, `/\n/evil.example`).
  - Dot segments that only change the path (`/a/../b`).

## Relationships
The only dependency is the function under test, `isSameOriginPath`, in `src/infrastructure/utils/same-origin-path.ts`. There are no other graph neighbors.

## Notes
- The input type is not just a string: the function receives arrays and `undefined`, matching raw query-param values.
- `/a/../b` is refused even though it stays on the same origin. That case is labelled "dot segments that only change the path", so any normalization or traversal is rejected rather than resolved.
- `//` inside a query string is accepted, but not in the path.
- Backslash cases use `String.raw` so the backslash reaches the function literally.
=======
Unit tests for `isSameOriginPath`, the check applied to a `?continue=` value to decide whether a sign-in screen may redirect to it. The tests list the path shapes that are allowed and the forms an attacker might use to build an open-redirect (phishing) link.

## Key elements
- **`describe('isSameOriginPath')`** has two table-driven `it.each` blocks.
- **Accepted paths** (must return `true`):
  - `/en/notes`
  - `/en/notes?page=2#top`
  - `/`
  - `/products?category=x#top`
  - `/products?q=o'neil`
  - `/products#top`
  - `/en/notes?next=//x`. A `//` inside the query string is allowed.
- **Refused values** (must return `false`):
  - An array, which stands in for a repeated query param.
  - A protocol-relative URL: `//evil.example`.
  - A backslash that browsers read as a slash: `/\evil.example`.
  - An absolute URL: `https://evil.example/phish`.
  - `undefined`.
  - A path with no leading slash: `en/notes`.
  - Dot segments that resolve to a protocol-relative URL: `/..//evil.example`, `/a/../..//evil.example`, and the percent-encoded `/%2e%2e//evil.example`.
  - A backslash after a dot segment: `/.\/evil.example`.
  - Tab or newline characters, which browsers strip: `/\t/evil.example` and `/\n/evil.example`.
  - Dot segments that only change the path: `/a/../b`.

## Relationships
This file has no graph neighbors. It tests `isSameOriginPath` (imported from `@/infrastructure/utils/same-origin-path.ts`) and uses Vitest (`describe`, `it`, `expect`).

## Notes
- The function takes an unknown-typed input, since the tests pass arrays and `undefined`. It returns a plain boolean.
- `/a/../b` is refused even though it stays on the same origin. Any path whose dot segments change it is rejected, not normalized.
- The backslash cases use `String.raw`, so the backslash reaches the function as a literal character.
>>>>>>> core
