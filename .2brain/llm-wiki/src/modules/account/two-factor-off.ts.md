---
source: src/modules/account/two-factor-off.ts
generated_at: 2026-12-14T10:34:10.045608+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/two-factor-off.ts

## Purpose
Provides a single stateless check for the "2FA stop" condition: after too many wrong codes in a row, the app and emailed two-factor codes are switched off, and only a backup code works until one is used. It lets the reauth dialog and the challenge view share one definition of that condition.

## Key elements
- `isTwoFactorOff(value: unknown): boolean` — the only export. Takes whatever a `.catch` caught, extracts the first API error via `getFirstApiError`, and reports whether its `code` equals `ERROR_CODES.TWO_FACTOR_FACTORS_OFF`. If there is no API error, the optional chaining yields `undefined`, so the comparison is not satisfied.

## Relationships
- Imports `ERROR_CODES` from `@api/error-codes` and `getFirstApiError` from `@/infrastructure/http/envelope.ts`; neither is one of this file's graph neighbors.
- The module doc says it is shared by `src/modules/account/components/ReauthDialog.vue` and `src/modules/account/views/TwoFactorChallenge.vue`, which use it to detect this refusal.
- Covered by `src/modules/account/tests/two-factor-off.spec.ts`.

## Notes
- The input is typed `unknown` on purpose, since caught values are untyped at this boundary. Only the first API error's code is inspected.
