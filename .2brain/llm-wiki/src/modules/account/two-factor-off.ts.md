---
source: src/modules/account/two-factor-off.ts
generated_at: 2026-12-19T11:17:04.616967+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/two-factor-off.ts

## Purpose
Provides a single stateless check for the "2FA stop" condition. This is the state where too many wrong codes in a row switched off the authenticator app and emailed codes, so only a backup code works until one is used. The reauth dialog and the challenge view share it, so both detect the condition the same way.

## Key elements
- `isTwoFactorOff(value: unknown): boolean` is the only export. It takes whatever a `.catch` caught and checks whether the first API error's `code` equals `ERROR_CODES.TWO_FACTOR_FACTORS_OFF`. The result is a boolean comparison, so a missing API error does not match.

## Relationships
- **Imports** `ERROR_CODES` from `@api/error-codes` and `getFirstApiError` from the HTTP envelope module (`@/infrastructure/http/envelope.ts`). `getFirstApiError` extracts the first API error from the caught value.
- **`src/modules/account/components/ReauthDialog.vue`** and **`src/modules/account/views/TwoFactorChallenge.vue`** are the shared consumers named in the module doc comment.
- **`src/modules/account/tests/two-factor-off.spec.ts`** is the spec for this check.

## Notes
- The input is typed `unknown` on purpose, because the caught value hasn't been narrowed at this boundary.
- Only the first API error in the response is inspected. Any further errors are ignored.
