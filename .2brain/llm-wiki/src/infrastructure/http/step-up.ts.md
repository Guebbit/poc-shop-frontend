---
source: src/infrastructure/http/step-up.ts
source_sha256: 4677fd08f0737bdddc46c64f4e947ee76d25eb3b21dc330ea17f619ceb03df38
context_sha256: 3a489dd6e4e34f81a17895a62a6b34825a418b657a495c669cab5ae03dd6e9cc
generated_at: 2026-12-19T11:03:37.897367+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/step-up.ts

## Purpose
Response-error interceptor for the "step-up" re-authentication flow. When a request fails with a 401 carrying the `REAUTH_REQUIRED` error code, it parks the request, shows a single re-auth prompt, and replays the request once a fresh session exists. All other 401s go to the session credential's `onUnauthorized` handler unchanged.

## Key elements
- **`onResponseRejectWithStepUp(error)`** (exported): the interceptor.
  - It reads the problem body once with `readProblemBody`. This matters for `blob`/`text` requests, which return even error bodies unparsed.
  - It extracts the first API error's `code` and `details` with `getFirstApiError`.
  - It handles a request only if the status is 401, the code is `REAUTH_REQUIRED`, a request config exists, and `_steppedUp` is not already set.
  - Otherwise it returns `sessionCredential()?.onUnauthorized(error, body) ?? onResponseReject(error)`.
- **`requestFreshSession`**: a `singleFlight`-wrapped call to `useReauthPromptStore().requestStepUp(demandedMethods)`. N parked requests share one dialog.
- **`demandedMethods`** (module-level `let`): the proofs the challenge asks for. It is set just before the prompt is requested. Only the call that actually starts the prompt reads it, so joining requests share the first request's demand.
- **`methodsOf(details)`**: pulls `details.methods` and keeps only the string entries. It returns `[]` if `details` or `methods` is missing or malformed, meaning the challenge asks for recency alone.

## Relationships
- `client.ts`: supplies `instance`, which is used to replay the parked request.
- `envelope.ts`: supplies `getFirstApiError` and `isObjectRecord` for reading the error code and details.
- `interceptors.ts`: supplies `onResponseReject`, the normalized rejection, and `hasAskerLeft`, which checks whether the original asker is gone.
- `problem.ts`: supplies `readProblemBody`.
- `reauth-prompt.ts`: supplies `useReauthPromptStore`, which opens the dialog.
- `single-flight.ts`: supplies `singleFlight`.
- `types.ts`: supplies the config and error-body types, including `AxiosRequestConfigWithRetry` with its `_steppedUp` flag.
- `install.ts`: it is a graph neighbor, but this file's content shows no direct use of it.

## Notes
- **Ordering:** this interceptor must see the error code before the credential's `onUnauthorized` does. Otherwise the credential would refresh, which succeeds because the refresh cookie is still valid. The request would replay and get `REAUTH_REQUIRED` again, with nothing left to do about it.
- **Loop guard:** the replay is marked `_steppedUp: true`, so a second `REAUTH_REQUIRED` on the replay is not intercepted again. It falls through to the credential or the normal rejection.
- **Asker-left check:** `hasAskerLeft` runs twice, before parking and again after the prompt resolves. If the asker has left, the request is rejected via `onResponseReject` and not replayed. This keeps one person from proving a password for another's request.
- **Prompt closed:** if the prompt closes without a fresh session, the request is rejected with its own 401 via `onResponseReject`.
- **No credential:** with no credential registered, other 401s are returned as the normalized rejection.
- `onResponseReject` is typed `Promise<never>`, so only a fresh session reaches the replay.
