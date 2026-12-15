---
source: tests/unit/infrastructure/utils/same-origin-path.spec.ts
generated_at: 2026-12-14T14:51:39.728732+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/same-origin-path.spec.ts

## Purpose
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
