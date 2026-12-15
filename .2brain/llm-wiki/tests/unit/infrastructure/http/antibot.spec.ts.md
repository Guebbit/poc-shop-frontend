---
source: tests/unit/infrastructure/http/antibot.spec.ts
generated_at: 2026-12-14T14:44:03.026919+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/antibot.spec.ts

## Purpose
Vitest unit tests for the antibot helpers in `src/infrastructure/http/antibot.ts`. They cover `withAntibotToken`, the header merge that every gated form's submit goes through, and `isAntibotVerificationFailed`, the check login and payment use on a 401 to decide whether to retry.

## Key elements
- **`withAntibotToken` tests**
  - With no token, the options object is returned unchanged. It is the same reference (`toBe`), and `undefined` stays `undefined` when no options are passed either.
  - With a token, the result carries an `antibot-challenge-token` header set to that token.
  - Headers the caller already set (e.g. `X-Custom`) are kept next to the new header.
  - Other options the caller passed (e.g. `onUploadProgress`) are preserved alongside the header.
- **`isAntibotVerificationFailed` tests**
  - Returns `true` for `{ errors: [{ code: 'ANTIBOT_VERIFICATION_FAILED' }] }`.
  - Returns `false` for a different structured error code (`REAUTH_REQUIRED`).
  - Returns `false` for values with no structured error: `undefined` and a plain `Error`.
- **`onUploadProgress`**: a no-op function used as a stand-in for a real per-call option, such as the one `signup` attaches.

## Relationships
This file has no graph neighbors. It imports the module under test (`src/infrastructure/http/antibot.ts`, via the `@/infrastructure/http/antibot.ts` alias) directly.

## Notes
- The tests only check that options are preserved and merged. They do not exercise any network or retry behavior.
- The "unchanged" case asserts reference identity, so an implementation that returned an equal copy would fail it.
