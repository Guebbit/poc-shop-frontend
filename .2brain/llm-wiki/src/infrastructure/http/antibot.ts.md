---
source: src/infrastructure/http/antibot.ts
source_sha256: 5487d2a3605b74951cdfb8754489cd7569afe3fee3eeabc9f7d30004f488b5b1
context_sha256: ccbf8d8228da45ac00a655deb4fd9153032978ce3fb0ad55b4c6bf5406f5bd70
generated_at: 2026-12-19T11:01:30.321749+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/antibot.ts

## Purpose
Frontend helpers for forms that sit in front of the backend's `humanChallengeGate`. `.vue` files import this module instead of `@api` directly, because the `no-restricted-imports` lint rule forbids that. It attaches a solved human-challenge token to a request and detects the 403 that means the visitor must solve the challenge and retry the same submit. The paired backend counterpart is `<paired-backend>/src/infrastructure/http/middlewares/human-challenge.ts`.

## Key elements
- `withAntibotToken(token, options?)` merges the token into the request headers under `antibot-challenge-token`, the header `humanChallengeGate` reads.
  - If `token` is falsy, it returns `options` unchanged. That covers an active provider of `none` and a visitor who hasn't solved the challenge yet.
  - Otherwise it returns a shallow copy of `options` with the header added next to any existing headers.
  - Other axios options, such as `onUploadProgress`, are preserved.
- `isAntibotVerificationFailed(error)` returns `true` when the first structured API error on a rejected value has code `ERROR_CODES.ANTIBOT_VERIFICATION_FAILED`. Callers use it as the cue to render `HumanCheck` inline and let the visitor retry.

## Relationships
- `src/infrastructure/http/envelope.ts`: `isAntibotVerificationFailed` uses its `getFirstApiError` to pull the first structured error out of the caught value.

## Notes
- `withAntibotToken` spreads `options?.headers`, which may be an `AxiosHeaders` instance. An eslint-disable comment documents this, noting that `orvalMutator` merges headers the same way.
- Only the first structured error is checked, so a response carrying several errors is judged by its first one.
