---
source: src/infrastructure/http/install.ts
source_sha256: 30e832ed6ed8c8bdccf54016e1a26237c643be3f40ad751e88cfe1ade318b340
context_sha256: 9e0fd79724cca64996cb4e35ce17b5e340f95c459e213cfe7addf22b183c5de3
generated_at: 2026-12-14T09:58:11.696166+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/install.ts

## Purpose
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
