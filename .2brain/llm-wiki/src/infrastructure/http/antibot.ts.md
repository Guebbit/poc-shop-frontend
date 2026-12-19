---
source: src/infrastructure/http/antibot.ts
<<<<<<< HEAD
source_sha256: 5487d2a3605b74951cdfb8754489cd7569afe3fee3eeabc9f7d30004f488b5b1
context_sha256: ccbf8d8228da45ac00a655deb4fd9153032978ce3fb0ad55b4c6bf5406f5bd70
generated_at: 2026-12-14T09:56:55.633017+00:00
=======
generated_at: 2026-12-19T06:08:47.539512+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/antibot.ts

## Purpose
<<<<<<< HEAD
Frontend helpers for forms that call backend endpoints protected by `humanChallengeGate`. `.vue` files use this module instead of importing `@api` directly (`no-restricted-imports`). It attaches a solved human-challenge token to a request and detects the "verification failed" error, so the UI can show the widget and let the visitor retry the same submit.

## Key elements
- `withAntibotToken(token, options?)` — merges the `HumanCheck` token into the request's axios config headers under `antibot-challenge-token`, keeping any headers and options the caller already set (e.g. `onUploadProgress`). If `token` is falsy (provider `none`, or not yet solved), it returns `options` unchanged. Otherwise it returns a shallow copy.
- `isAntibotVerificationFailed(error)` — returns `true` when the first structured API error on a rejected value has code `ANTIBOT_VERIFICATION_FAILED`.
- `ANTIBOT_TOKEN_HEADER` (private) — the header name `humanChallengeGate` reads off every gated request.

## Relationships
- `src/infrastructure/http/envelope.ts` — `getFirstApiError` is used to pull the first structured error out of an unknown caught value for the code check.

## Notes
- The headers spread carries an eslint-disable for `no-misused-spread`. It is intentional: it copies `AxiosHeaders`' own enumerable entries, the same way `orvalMutator` merges headers.
- `withAntibotToken` can return `undefined` when both `token` and `options` are absent.
=======
Front-end helpers for forms that sit in front of the backend's `humanChallengeGate`. `.vue` files import from here instead of `@api` directly (restricted by `no-restricted-imports`). It attaches a solved human-challenge token to outgoing requests. It also detects the 403 that means the visitor should be shown the challenge widget and retry the same submit. The paired backend counterpart is a `human-challenge.ts` middleware in the backend repository.

## Key elements
- `withAntibotToken(token, options?)`: returns axios request config with the `antibot-challenge-token` header set to `token`.
  - If `token` is falsy (`undefined`, or an empty string), it returns `options` unchanged. This covers the `none` provider and a challenge that hasn't been solved yet.
  - Otherwise it returns a shallow copy of `options` whose `headers` merge any existing headers with the token header.
- `isAntibotVerificationFailed(error)`: returns `true` when the first structured API error on a rejected value has code `ERROR_CODES.ANTIBOT_VERIFICATION_FAILED`.
- `ANTIBOT_TOKEN_HEADER` (private): the header name `humanChallengeGate` reads on gated requests.

## Relationships
- Imports `getFirstApiError` from `src/infrastructure/http/envelope.ts`. That function extracts the first structured error from a caught value, and `isAntibotVerificationFailed` compares its `code`.
- Imports `ERROR_CODES` from `@api/error-codes` for the error code constant.
- Takes the `AxiosRequestConfig` type from axios.
- Its docs refer to the `HumanCheck` component, which emits the token, and to `orvalMutator`, which merges headers the same way. Neither is imported here.

## Notes
- Headers are merged with an object spread, so other per-call options such as `onUploadProgress` carry over. An ESLint `no-misused-spread` suppression on that line explains why the spread is safe.
- Only the first API error is checked. A response that carries the antibot code in a later position would not be detected.
>>>>>>> core
