---
source: tests/unit/app/error-messages.spec.ts
source_sha256: 306b250e0e1843ce182a3da40c244696b7e950aa11f78fd1377b73428e850506
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:36:28.544190+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/error-messages.spec.ts

## Purpose
Vitest unit tests for `@/app/utils/error-messages`. They check the predicate that the error page and the router's error handler both rely on. Its job is to keep messages outside this app's own dictionary from reaching the page, the URL, or Umami's pageview verbatim.

## Key elements
- `describe('isKnownErrorMessage')`: the only test suite in the file.
- Table test (`it.each`) with these expectations:
  - `true` for `error-page.not-found`, `error-page.unexpected` and `navigation.error-forbidden`.
  - `false` for a raw dynamic-import failure message (`Failed to fetch dynamically imported module: https://example.com/assets/x.js`), `Network Error`, and the empty string.
- Generic-key test: asserts `isKnownErrorMessage(GENERIC_ERROR_KEY)` is `true`. This is a sanity check on the fixture, since the error page translates the generic key like any other known key.

## Relationships
- Imports `GENERIC_ERROR_KEY` and `isKnownErrorMessage` from `@/app/utils/error-messages`, which is the code under test.
- No other graph neighbors; the spec imports nothing besides Vitest and the module under test.

## Notes
- The `false` cases are raw runtime error strings, such as chunk-load and network failures. Only dictionary-style keys count as known.
