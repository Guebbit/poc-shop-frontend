---
source: src/infrastructure/http/antibot.ts
source_sha256: 5487d2a3605b74951cdfb8754489cd7569afe3fee3eeabc9f7d30004f488b5b1
context_sha256: ccbf8d8228da45ac00a655deb4fd9153032978ce3fb0ad55b4c6bf5406f5bd70
generated_at: 2026-12-14T09:56:55.633017+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/antibot.ts

## Purpose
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
