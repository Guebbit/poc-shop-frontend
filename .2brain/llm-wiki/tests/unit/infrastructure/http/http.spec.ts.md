---
source: tests/unit/infrastructure/http/http.spec.ts
source_sha256: 04825869d3cc645c61a7d6a9aa3703a2d075b1342b6fabc3a2692dc676499240
context_sha256: 48b846070baca1501c4597d1ea1fc598d6897a36c39ad490aeb573de2efb4507
generated_at: 2026-12-14T14:46:20.841258+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/http.spec.ts

## Purpose
Vitest unit tests for `onResponseReject` in `src/infrastructure/http/interceptors.ts`, the axios response-rejection handler. They check how axios errors are normalised into problem-details-shaped rejections that the UI and error reporting consume.

## Key elements
- **Module mocks**
  - `@/infrastructure/session` is stubbed: `useSessionStore` returns `hasSession: { value: false }`, and `sessionCredential` returns `undefined`.
  - `pinia` is stubbed: `storeToRefs` is an identity function and `defineStore` returns `vi.fn()`. This is needed because importing the http module pulls in `step-up.ts` → `reauth-prompt.ts`, which calls `defineStore` at import time.
  - `@/i18n` keeps the real module via `importOriginal`, and only `getCurrentLocale` is overridden to return `'en'`. `translate` stays real, so messages are checked against actual locale text.
- **`beforeAll`**: loads the `en` locale with `loadLocale('en')`.
- **`makeAxiosError(status, data, headers)`**: builds an axios-like rejection with `response`, `message` and `config.url`.
- **`describe('onResponseReject')`** covers these cases:
  - Problem details pass through unchanged.
  - A validation item's `details.field` is lifted to a top-level `field`, and `path` is added from `config.url`.
  - `x-request-id` and `traceparent` headers become `requestId` and `traceparent`, and are omitted when the headers are absent.
  - Every rejection carries the uppercased `method` and `path`.
  - A 401 or 403 with an empty body is normalised to `type: 'about:blank'` with `UNAUTHORIZED` or `FORBIDDEN` errors and localized detail text.
  - A body served as `application/problem+json` is read like any other JSON.
- **`describe('onResponseReject — fallback normalisation')`** covers errors that are not API problem details:
  - Any 5xx, including exactly 500, gets the canonical `internal-server-error` message.
  - A 499 keeps its own `statusText` as `detail`.
  - The fallback has exactly one error item, `{ code: 'CLIENT_ERROR', message: 'Error' }`.
  - With no response, the rejection has `status: 0` and code `NETWORK_ERROR`.
  - `it.each` maps axios codes `ECONNABORTED` and `ETIMEDOUT` to `TIMEOUT`, and `ERR_CANCELED` to `CANCELED`.
  - `statusText` is preferred over the axios `message`.

## Relationships
- `tests/support/unit/fixtures.ts` provides `aProblem(status, errors)`, which builds problem-details payloads for the pass-through, field-lifting, request-id and problem+json tests.
- `tests/support/stub.ts` provides `asStub<never>()`, which casts partial error objects without a `response` so they can be passed to `onResponseReject`.

## Notes
- The tests import `interceptors.ts` dynamically inside each test, after the mocks are registered. They return promises and use `.rejects` rather than `async`/`await`.
- `status: 0` marks transport failures, which `isTransportFailure` in `src/infrastructure/utils/errors.ts` relies on to tell them from answered requests.
- The 5xx canonical message is asserted so that server internals do not leak into the UI.
