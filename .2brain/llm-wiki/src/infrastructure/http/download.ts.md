---
source: src/infrastructure/http/download.ts
source_sha256: 05943c0036fc0a0a3fb1b5ead9c25c39eaa2c42455fd5d179e70beb03ef2b1fb
context_sha256: 571c66f166dc4693fafc6b7026dfa8b24774fd6bf6608fd4c1b8aa2bd2189593
generated_at: 2026-12-14T09:57:14.883378+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/download.ts

## Purpose
Client-side download support for the shared axios instance. The server names every file it sends via `Content-Disposition` (RFC 6266), so this file turns a blob response carrying that header into a `File` bearing the server's name. Call sites then save `file.name` rather than inventing one. It is a leaf of the http tier: it imports only the header parser (`content-disposition`), `downloadBlob` from `@guebbit/js-toolkit`, and the axios `AxiosResponse` type, nothing else from the app.

## Key elements
- `filenameOf(header)` (internal): parses a `Content-Disposition` value with `content-disposition`'s `parse` and returns `parameters.filename`, which includes the RFC 8187 `filename*` form. It returns `undefined` if the header is malformed (`parse` throws, caught locally) or names no file.
- `onDownloadResponse(response)` (exported): a response interceptor. If `response.data` is a `Blob` and the `content-disposition` header is a string with a usable filename, it replaces `response.data` with `new File([blob], name, { type: blob.type })`. In every other case the response passes through untouched. It always returns the response.
- `saveDownload(file)` (exported): saves a download under `file.name` by calling `downloadBlob(file, file.name)`. It throws a `TypeError` if the argument is not a `File`.

## Relationships
- `src/infrastructure/http/install.ts`: a graph neighbor in the same http tier. This file does not reference it, so no interaction is visible here. The module doc only says the interceptor is wired onto the shared axios instance elsewhere.
- `src/modules/orders/composables/use-order-documents.ts`: a graph neighbor on the consumer side. This file does not reference it. It is the kind of call site `saveDownload` is meant for.

## Notes
- `saveDownload` narrows with `instanceof File` and never casts. A plain `Blob` means the answer had no usable `Content-Disposition`, or the browser could not read it (see the API's CORS `exposedHeaders`). Saving it under an invented name would hide that, so it throws instead.
- A malformed header does not fail the request. The plain `Blob` is kept and the failure only shows up later in `saveDownload`.
- The `try/catch` in `filenameOf` carries an ESLint `no-restricted-syntax` disable, because `parse` has no non-throwing form.
