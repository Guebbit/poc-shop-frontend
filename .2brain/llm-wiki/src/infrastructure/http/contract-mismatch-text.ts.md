---
source: src/infrastructure/http/contract-mismatch-text.ts
source_sha256: 49e10afc1f06eff57dfc4c42853ebd91c3457885902c0f6c46ed948cc4123f6f
context_sha256: 076d234edf1030024c2082f09a44f3e4570a169e87783cdd9e8498f2594c981c
generated_at: 2026-12-14T09:57:04.256238+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/contract-mismatch-text.ts

## Purpose
Holds the shared wording for `[contract] … does not match the …` diagnostics. Three producers emit the phrase (the response and request validators, and the SSE client), and the Cypress hook matches it. Keeping it in one place means a rewording can't silently break the hook.

## Key elements
- `CONTRACT_MISMATCH_TEXT` — the string `'does not match the'`. It goes between the subject and the schema it was checked against in a contract diagnostic.

## Relationships
- `src/infrastructure/http/validate.ts` — one of the diagnostic producers (the response/request validators) that uses this text.
- `scripts/e2e/contract-mismatch.ts` — the Cypress-side hook that matches diagnostics against this phrase.

## Notes
- The file deliberately has no imports. The Cypress hook pulls in this file and nothing else of the app, so adding an import would drag app code into that bundle.
- Changing the string changes what both the producers emit and what the hook matches, so they stay in sync.
