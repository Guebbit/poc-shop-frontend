---
source: src/infrastructure/http/interceptors.ts
source_sha256: 9c94cdaa1d1167ea6c29e7a27b16e60a0b09cf296a16ddf1f77d4b288c731245
context_sha256: 25dd861617c7e2fc6245fea4f1a7cea8b7b188f8f0224148dbeb9a1e8276733d
generated_at: 2026-12-14T09:58:30.700658+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/interceptors.ts

## Purpose
Axios request/response interceptors for the app's HTTP client. On the way out, they attach auth, language, and analytics-consent headers. On the way back, they normalize every rejection into one problem-details envelope. They contain no refresh logic; that lives in the session credential's `onUnauthorized` in `src/infrastructure/session.ts`.

## Key elements
- `onRequest` — request interceptor.
  - Calls `sessionCredential()?.authorize(headers)` and sets `Accept-Language` from `getCurrentLocale()`.
  - Stamps `config._askedBy` with the current viewer id, using `??=` so a replay keeps the first sender.
  - Calls `noteActivity()` when a session exists and the `Session-Passive` header is not `'true'`.
  - Sets `Analytics-Consent` only when analytics consent is enabled: `'false'` for a denied choice (signed in or not), `'true'` for a granted choice only when there is no session.
- `onRequestReject` — passes transport/setup errors through with `Promise.reject`.
- `hasAskerLeft(config)` — returns `true` when the request was stamped for a viewer who is no longer the current one. A request sent with nobody signed in carries no stamp and is never "left".
- `rejectionOf(error, body)` — builds the single rejection shape for call sites, in three cases:
  - **Body has `errors`:** the body passes through, with correlation fields added and each item run through `withFieldLifted`.
  - **No `response`:** a synthetic problem with status `0` and a code of `TIMEOUT`, `CANCELED` or `NETWORK_ERROR`.
  - **Anything else:** a synthetic problem from the status, using `getFallbackMessage` and `getFallbackErrorCode`.
- `withFieldLifted` — copies `details.field` to a top-level `field` on an error item so form error handling can place it under the right input. Items that already have `field` are left alone.
- `getFallbackMessage`, `getFallbackErrorCode`, `getTransportErrorCode` — local helpers that pick the translated message and the client's own error codes.
- The response error normalizer is documented as reading the body first via `readProblemBody`, so `text` and `blob` response types still yield a body. The rest of it was not visible.

## Relationships
- `src/infrastructure/http/problem.ts` supplies `readProblemBody` and `syntheticProblem`.
- `src/infrastructure/http/url.ts` supplies `toPathname`, used to record the request `path` in the correlation fields.
- `src/infrastructure/http/types.ts` supplies `AxiosRequestConfigWithRetry` (including `_askedBy`), `AxiosRequestData`, `AxiosResponseErrorBody` and `AxiosResponseErrorData`.
- `src/infrastructure/session.ts` supplies `sessionCredential` and `useSessionStore` (`hasSession`, `viewer`). Refresh and 401 handling are delegated there.
- The other http neighbors (`install.ts`, `single-flight.ts`, `reauth-prompt.ts`, `step-up.ts`) are not imported here. From what is visible, `hasAskerLeft` is documented as the check that keeps prompts, refreshes, replays and sign-outs from acting on a departed viewer's 401 or step-up challenge. The visible part doesn't show which files call it.

## Notes
- There is deliberately no response success interceptor. Unwrapping to `response.data` here would make `instance.get()` misreport its return type, so `orvalMutator` is the one sanctioned unwrap point.
- Rejections are plain problem-detail objects, not `Error` instances. The `prefer-promise-reject-errors` lint rule is disabled on purpose because call sites destructure them.
- A no-response failure is given `status: 0`, which `isTransportFailure` (`src/infrastructure/utils/errors.ts`) keys on.
- A guest's analytics "yes" is never sent once signed in. The backend's stored `analyticsConsent` wins, and a stale header could re-grant tracking the user had denied.
- Fallback messages come from the app's own `api-errors.*` dictionary so they work when the backend is unreachable.
- Server errors (5xx) are logged only at debug level under the `http` scope, enabled with `VITE_APP_LOG_SCOPES=http`.
- Correlation fields added to rejections are `requestId` (from `x-request-id`), `traceparent`, `method` and `path`.
