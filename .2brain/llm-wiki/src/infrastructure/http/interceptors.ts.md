---
source: src/infrastructure/http/interceptors.ts
source_sha256: 9c94cdaa1d1167ea6c29e7a27b16e60a0b09cf296a16ddf1f77d4b288c731245
context_sha256: d0f29420f97ab655cab3b477d3804f95dab39db294085db6641a0b78191ba36f
generated_at: 2026-12-19T11:02:31.130127+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/interceptors.ts

## Purpose
Defines the axios request and response interceptors for the app's HTTP client. Outgoing requests get auth, language and analytics-consent headers. Every rejection coming back is normalized into one problem-details envelope. Token refresh is deliberately not handled here. It lives in the session credential's `onUnauthorized` in `src/infrastructure/session.ts`.

## Key elements
- `onRequest(config)`:
  - Calls `sessionCredential()?.authorize(config.headers)` to attach the bearer token, and sets `Accept-Language` from `getCurrentLocale()`.
  - Stamps `config._askedBy` with the current viewer id, using `??=` so a replay keeps the first sender.
  - Calls `noteActivity()` on the credential when a session exists and the request lacks `Session-Passive: true`.
  - Sets `Analytics-Consent`. A `denied` choice is sent as `'false'` always. A `granted` choice is sent as `'true'` only for guests, because a signed-in user's consent is held by the backend.
- `onRequestReject(error)`: passes setup or transport failures through as a rejected promise.
- `hasAskerLeft(config)`: exported. Returns `true` when a request was stamped for a viewer who is no longer the current viewer. A request sent with nobody signed in is never "left".
- `rejectionOf(error, body)`: internal. Builds the single rejection that call sites receive:
  - If the body has an `errors` field, it passes the body through. It adds `requestId` (from `x-request-id`), `traceparent`, `method` and `path`, and lifts each item's `details.field` to a top-level `field` (`withFieldLifted`).
  - If there is no response (offline, timeout, CORS, cancel), it builds a synthetic problem with `status: 0` and a code from `getTransportErrorCode`: `TIMEOUT`, `CANCELED` or `NETWORK_ERROR`.
  - Otherwise it builds a synthetic problem from the status, using `getFallbackMessage` and `getFallbackErrorCode`.
- `getFallbackMessage`, `getFallbackErrorCode`, `getTransportErrorCode`: helpers that pick the message and code when the server sent none.
- A response error normalizer follows these in the file. It reads the body first with `readProblemBody`, because `text` and `blob` response types deliver even error bodies as a string or Blob. The rest of that function is not visible in the source I was given.

## Relationships
- `url.ts`: `toPathname` extracts the path recorded in the rejection's `path`.
- `problem.ts`: `readProblemBody` and `syntheticProblem` build the normalized envelope.
- `types.ts`: supplies `AxiosRequestConfigWithRetry` (including `_askedBy`), `AxiosRequestData`, `AxiosResponseErrorBody` and `AxiosResponseErrorData`.
- `install.ts` and `step-up.ts` are graph neighbors. The visible code does not show how they interact with this file.

## Notes
- There is deliberately no response success interceptor. Unwrapping to `response.data` would make `instance.get()` misreport its type, so `orvalMutator` is the one sanctioned unwrap point.
- The fallback message keys (`api-errors.*`) live in the app's own dictionary so they work when the backend is unreachable.
- A 5xx is logged with `logger.debug` under the `http` scope (`VITE_APP_LOG_SCOPES=http`), not as an error.
- Rejections are plain objects, not `Error` instances. ESLint's `prefer-promise-reject-errors` is disabled on those lines on purpose, because downstream catches destructure the envelope.
- `hasAskerLeft` exists so a late 401 or step-up challenge is not acted on, with no prompt, refresh, replay or sign-out, once the viewer has changed.
- The file also imports from `src/infrastructure/session.ts` (`sessionCredential`, `useSessionStore`), `src/infrastructure/analytics-consent.ts`, `@/i18n` (`translate`, `getCurrentLocale`) and the app logger. These are not graph neighbors.
