---
source: src/infrastructure/http/types.ts
source_sha256: 890d949bb48b80c172e2f713d943ab86a7d79da43987557d507591fa7c3056d8
context_sha256: 25883133291b74fb7715b2fe7cf193753c92c43a25cca63adaccdc3129a1a1b0
generated_at: 2026-12-14T09:59:55.037969+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/types.ts

## Purpose

Shared type aliases for the HTTP tier. It defines the request and error payload shapes and the config extension that guards against retry loops. These types are referenced across `interceptors.ts`, the session credential's `onUnauthorized`, and `index.ts`.

## Key elements

- `AxiosRequestData` is `unknown`. It is deliberately unconstrained because the generated clients send everything from JSON envelopes to `FormData`.
- `AxiosResponseErrorData` is the shape every rejected request is normalized to. It is `Problem` (from `@/types`) plus these optional fields lifted off the request and response:
  - `requestId`: from the `x-request-id` header.
  - `traceparent`: the W3C trace context header.
  - `method`: the upper-cased HTTP method of the failed request.
  - `path`: the pathname only, with no origin or query string, so calls to the same route group together.
- `AxiosResponseErrorBody` is `unknown`. It is the raw error response body before normalization.
- `AxiosRequestConfigWithRetry` is `AxiosRequestConfig` plus the retry loop guards:
  - `_refreshed`: the request has already been through one refresh-and-replay. It is also set on the refresh call itself, so that call's own 401 cannot trigger another refresh.
  - `_steppedUp`: the request has already been through one step-up-and-replay.
  - `_askedBy`: the viewer id the request was first sent for. `onRequest` stamps it and it is kept on every replay. It is absent when nobody was signed in. The file points to `hasAskerLeft`.

## Relationships

- `interceptors.ts` uses these types. Per the field docs, `onResponseReject` lifts `requestId`, `traceparent`, `method` and `path` into `AxiosResponseErrorData`, and `onRequest` stamps `_askedBy`.
- `step-up.ts` sets `_steppedUp` on `AxiosRequestConfigWithRetry`.
- The session credential's `onUnauthorized` sets the refresh guard.
- `validate.ts` is a graph neighbor. This file does not state how it uses these types.
- Imports `AxiosRequestConfig` from `axios` and `Problem` from `@/types`.

## Notes

- The file contains only types, with no runtime code.
- The two guards are independent: a request already refreshed can still be stepped up once, and vice versa. Each blocks only the attempt it names.
- All guard fields are optional, so normal call sites never set them.
- The `traceparent` doc says both backends expose that header and never `x-trace-id`, which nothing here has sent.
