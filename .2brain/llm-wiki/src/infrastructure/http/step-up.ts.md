---
source: src/infrastructure/http/step-up.ts
generated_at: 2026-12-14T09:59:49.095746+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/step-up.ts

## Purpose
Response error interceptor for the step-up flow. When the API answers a 401 with the `REAUTH_REQUIRED` error code, the request is parked, one `ReauthDialog.vue` prompt is shown (single-flight), and the request is replayed once a fresh session exists. Every other 401 is delegated unchanged to the session credential's `onUnauthorized`.

## Key elements
- `onResponseRejectWithStepUp(error)` (exported): the interceptor.
  - It reads the problem body with `readProblemBody`, because `blob`/`text` requests deliver their refusals unparsed.
  - It takes the first API error's `code` and `details`.
  - If the status is 401, the code is `REAUTH_REQUIRED`, the request config exists and `_steppedUp` is not yet set, it runs the step-up path.
  - Otherwise it returns `sessionCredential()?.onUnauthorized(error, body) ?? onResponseReject(error)`.
- `requestFreshSession`: a `singleFlight`-wrapped call to `useReauthPromptStore().requestStepUp(demandedMethods)`. Many parked requests share one dialog.
- `demandedMethods` (module-level `let`): the methods the challenge asks for. It is set just before `requestFreshSession()` is called. Only the call that actually starts the prompt reads it, so requests that join an open prompt share the first one's demand.
- `methodsOf(details)`: safely extracts string entries from `details.methods`. It returns `[]` when absent or malformed, meaning recency alone is required.

## Relationships
- `client.ts`: supplies `instance`, which is used to replay the parked request.
- `envelope.ts`: `getFirstApiError` and `isObjectRecord` parse the error body and `details`.
- `interceptors.ts`: `onResponseReject` is the normalized rejection (typed `Promise<never>`). `hasAskerLeft` is checked before opening the prompt and again before replay.
- `problem.ts`: `readProblemBody` produces the parsed body.
- `reauth-prompt.ts`: `useReauthPromptStore` provides the prompt (`requestStepUp`).
- `single-flight.ts`: `singleFlight` deduplicates prompt opening.
- `types.ts`: provides `AxiosRequestConfigWithRetry` (with the `_steppedUp` flag) and the error body/data types.
- `install.ts`: a graph neighbor, but this file does not reference it. Presumably the interceptor is registered there, though that isn't visible here.

## Notes
- **Ordering matters.** This interceptor must see the error code before the credential's `onUnauthorized` runs. A `REAUTH_REQUIRED` 401 is still a 401. The refresh would succeed because the refresh cookie is valid, the replay would get `REAUTH_REQUIRED` again, and nothing would be solved.
- The non-step-up 401 path uses `sessionCredential()` from `@/infrastructure/session.ts` and the code comes from `ERROR_CODES.REAUTH_REQUIRED` in `@api/error-codes`; both are imported from outside the HTTP module.
- If the prompt closes without a fresh session, the request's own 401 is rejected through `onResponseReject(error)`.
- **Asker left.** If the original asker has left (`hasAskerLeft`), the request is rejected, not replayed. This applies both when the challenge arrives late and when the asker leaves while the prompt is open. The aim is that a different visitor never proves a password for someone else's request.
- **One replay only.** The replay is marked `_steppedUp: true`, so it is not stepped up a second time. A failure of the replay for another reason (field error, conflict, rate limit, 5xx) is returned as that rejection.
- If no credential is registered, the rejection is returned as it is via `onResponseReject`.
