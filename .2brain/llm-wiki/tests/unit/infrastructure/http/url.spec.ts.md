---
source: tests/unit/infrastructure/http/url.spec.ts
source_sha256: b5194df1881020605c49376d5a7df524b5a6411685638cb95197a4e53daaf3fd
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:48:00.092667+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/url.spec.ts

## Purpose
Vitest unit tests for `toPathname` in `src/infrastructure/http/url.ts`. The function normalises a request URL to a pathname, which is matched exactly by two consumers: the response-schema table's anchored route patterns and the session credential's excluded-paths set. A normalisation mistake would cause a route to be silently skipped rather than fail loudly, so the tests pin each rule.

## Key elements
- `describe('toPathname')` is the single suite, with seven cases:
  - `undefined` returns `/`. The health endpoint is `GET /`.
  - A relative path such as `/products` passes through unchanged.
  - An absolute `https://` URL returns its pathname (`/products/42`).
  - An absolute `http://` URL returns its pathname (`http://localhost:3000/cart/summary` gives `/cart/summary`).
  - The query string is dropped from a relative URL (`/products?page=1&pageSize=20` gives `/products`). Otherwise paginated requests would go unvalidated.
  - The query string is dropped from an absolute URL.
  - A path without a leading slash gets one (`products` gives `/products`). The table's patterns are anchored with `^\/`, so an unslashed path would match nothing.

## Relationships
- It imports `toPathname` from `@/infrastructure/http/url`, the only module under test.
- It has no graph neighbors. The header comment names the response-schema table and the session credential's excluded-paths set as consumers, but the file does not import them.

## Notes
- The tests cover only the cases listed above. Hash fragments, empty strings, and malformed URLs are not tested.
