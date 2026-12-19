---
source: tests/unit/infrastructure/http/antibot.spec.ts
generated_at: 2026-12-19T12:18:31.233653+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/antibot.spec.ts

## Purpose
Vitest unit tests for the antibot helpers in `src/infrastructure/http/antibot.ts`. They cover `withAntibotToken`, the header merge that every gated form submit goes through. They also cover `isAntibotVerificationFailed`, the check login and payment use on a 401 to decide whether to retry.

## Key elements
- **`withAntibotToken` tests**
  - With no token, the options object is returned as the same reference, unchanged.
  - With no token and no options, the result is `undefined`.
  - With a token, the result carries the `antibot-challenge-token` header.
  - Other caller headers (e.g. `X-Custom`) are kept next to the antibot header.
  - Non-header options such as `onUploadProgress` are preserved by reference alongside the header.
- **`isAntibotVerificationFailed` tests**
  - Returns `true` only for `{ errors: [{ code: 'ANTIBOT_VERIFICATION_FAILED' }] }`.
  - Returns `false` for other structured error codes such as `REAUTH_REQUIRED`.
  - Returns `false` for `undefined` and for a plain `Error`.
- **`onUploadProgress`**: a no-op function used as a stand-in for a real per-call option, such as the one `signup` attaches.

## Relationships
The dependency graph lists no neighbors for this file. It imports the two functions under test from the antibot module, via the `@/infrastructure/http/antibot.ts` alias.

## Notes
- The header name is `antibot-challenge-token`.
- The "no token" test uses `toBe`, so it checks reference identity, not just equal contents.
