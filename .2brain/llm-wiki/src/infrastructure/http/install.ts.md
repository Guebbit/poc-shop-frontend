---
source: src/infrastructure/http/install.ts
source_sha256: 91a866374afeca242a8a4f0b98cdf8891e87db797aeb44faca1e251ca1e95d0d
context_sha256: 3e41c8950fe5011ed76c35c37f395668cb2f8ccad86d76f220febb0d32316078
generated_at: 2026-12-19T11:02:14.537202+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/install.ts

## Purpose
Registers the request and response interceptors on the shared axios `instance`. It lives apart from `index.ts` because the interceptors read the session store, which reads the generated client, which imports `index.ts`'s `orvalMutator`. Keeping the wiring in `index.ts` would create a cycle that `npm run check:architecture` refuses. `src/main.ts` calls it once at boot. A spec that uses the real instance calls it in its own setup.

## Key elements
- `installHttpInterceptors(): void` is the file's only export. It attaches all handlers to the shared instance in this order:
  1. Request: `onRequest` with `onRequestReject` (auth).
  2. Request: `onEtagRequest`. It only reads and adds a header, so its order relative to auth doesn't matter.
  3. Response: an inline handler that returns the response unchanged if `hasAskerLeft(response.config)` is true. Otherwise it passes the response through `onEtagResponse`.
  4. Response: `onDownloadResponse`. It turns a blob that the server named via `Content-Disposition` into a `File`, so call sites can save `file.name`.
  5. Response rejection only: `onResponseRejectWithStepUp`, registered as `use(undefined, …)`.

## Relationships
- `client.ts` provides the shared axios `instance` that the interceptors are attached to.
- `interceptors.ts` provides `onRequest`, `onRequestReject` and `hasAskerLeft`.
- `etag.ts` provides `onEtagRequest` and `onEtagResponse`.
- `download.ts` provides `onDownloadResponse`.
- `step-up.ts` provides `onResponseRejectWithStepUp`. Per the comments, step-up wraps refresh, so a `REAUTH_REQUIRED` 401 is caught before the refresh branch tries to fix it by renewing a cookie.

## Notes
- Call it once per process. A second call registers every handler again.
- axios runs request interceptors last-registered first and response interceptors in registration order. Passing `undefined` skips the fulfilled or rejected side.
- The etag response handler is skipped when the asker has left. This stops an answer meant for a departed person from handing its tag to the person who is now present.
- The inline response handler observes successes without unwrapping them. Failures pass on untouched to the step-up handler.
