---
source: src/infrastructure/http/install.ts
<<<<<<< HEAD
source_sha256: 30e832ed6ed8c8bdccf54016e1a26237c643be3f40ad751e88cfe1ade318b340
context_sha256: 9e0fd79724cca64996cb4e35ce17b5e340f95c459e213cfe7addf22b183c5de3
generated_at: 2026-12-14T09:58:11.696166+00:00
=======
source_sha256: 91a866374afeca242a8a4f0b98cdf8891e87db797aeb44faca1e251ca1e95d0d
context_sha256: 3e41c8950fe5011ed76c35c37f395668cb2f8ccad86d76f220febb0d32316078
generated_at: 2026-12-19T06:08:57.506522+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/install.ts

## Purpose
<<<<<<< HEAD
Registers the request and response interceptors on the shared axios `instance`. It lives in its own file, separate from `index.ts`, to avoid an import cycle. The interceptors read the session store, which reads the generated client, which imports `index.ts`'s `orvalMutator`. `npm run check` refuses that cycle.

## Key elements
- `installHttpInterceptors(): void` is the only export. It wires every interceptor onto the shared instance, in this order:
  1. Request: `onRequest` with `onRequestReject` as its rejection handler.
  2. Request: `onEtagRequest`.
  3. Response (fulfilled): a wrapper that returns the response unchanged if `hasAskerLeft(response.config)` is true, and otherwise returns `onEtagResponse(response)`.
  4. Response (fulfilled): `onDownloadResponse`, which turns a blob the server named via `Content-Disposition` into a `File`.
  5. Response (rejected only): `onResponseRejectWithStepUp`.

## Relationships
- `client.ts` provides the shared axios `instance` that all handlers are registered on.
- `interceptors.ts` provides `onRequest`, `onRequestReject` and `hasAskerLeft`.
- `etag.ts` provides `onEtagRequest` and `onEtagResponse`.
- `download.ts` provides `onDownloadResponse`.
- `step-up.ts` provides `onResponseRejectWithStepUp`. It is registered as the last response handler, and it must catch a `REAUTH_REQUIRED` 401 before the refresh branch would try to fix it by renewing a cookie.
- `src/main.ts` calls `installHttpInterceptors` once at boot. A spec that uses the real instance calls it in its own setup.

## Notes
- Call it once per process. A second call registers each handler again.
- Axios runs request interceptors last-registered first, and response interceptors in registration order. The ETag request handler is registered after auth only to keep the two request-side wirings together. Per the source comment, the order between them is not load-bearing.
- Passing `undefined` as the first argument to `use` skips the fulfilled handler. The step-up registration relies on this.
- The ETag response wrapper skips `onEtagResponse` when the asker has left. This stops an answer meant for a person who has left from handing its tag to the person who is there now.
=======
Registers the request and response interceptors on the shared axios `instance`. It lives apart from `index.ts` because the interceptors read the session store, which reads the generated client, which imports `index.ts`'s `orvalMutator`. Putting them in `index.ts` would create a cycle that `npm run check:architecture` rejects.

## Key elements
- `installHttpInterceptors(): void` is the only export. It attaches every interceptor to the shared instance, in this order:
  1. Request: `onRequest` with `onRequestReject`.
  2. Request: `onEtagRequest`.
  3. Response: an inline success handler. It returns the response unchanged if `hasAskerLeft(response.config)` is true. Otherwise it returns `onEtagResponse(response)`.
  4. Response: `onDownloadResponse`. It turns a blob that the server named via `Content-Disposition` into a `File`, so call sites can save `file.name`.
  5. Response (rejection only): `onResponseRejectWithStepUp`.

## Relationships
- `client.ts` supplies the shared `instance` that all handlers are registered on.
- `interceptors.ts` supplies `onRequest`, `onRequestReject` and `hasAskerLeft`.
- `etag.ts` supplies `onEtagRequest` and `onEtagResponse`.
- `download.ts` supplies `onDownloadResponse`.
- `step-up.ts` supplies `onResponseRejectWithStepUp`.

## Notes
- `src/main.ts` calls `installHttpInterceptors` once at boot. A spec that uses the real instance calls it in its own setup.
- Call it once per process. A second call registers every handler again.
- axios runs request interceptors last-registered first, and response interceptors in registration order. The ETag request handler only reads and adds a header, so its order relative to auth doesn't matter. It is registered next to `onRequest` so both request-side wirings sit together.
- The step-up handler is registered after the others. It must catch a `REAUTH_REQUIRED` 401 before the refresh branch tries to fix it by renewing a cookie, which was never the problem. See `step-up.ts`.
- The ETag response handler is skipped when the asker has left. This stops an answer meant for a departed user from handing its tag to the current user.
- The inline response handler observes successes without unwrapping them. Failures pass through untouched to the step-up wrapper.
>>>>>>> core
