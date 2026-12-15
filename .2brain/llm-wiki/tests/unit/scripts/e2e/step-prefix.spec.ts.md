---
source: tests/unit/scripts/e2e/step-prefix.spec.ts
source_sha256: ad66ad36bf489446393347e42f5fdca0d780636eebe0d27c409edae0a38dd6b4
context_sha256: 316b950ea106aaa15746fd050cccecafed28019df04cc6ac3d66898729298219
generated_at: 2026-12-14T15:01:34.893457+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/step-prefix.spec.ts

## Purpose
Vitest unit tests for `prefixWithStep`, the helper in `scripts/e2e/step-prefix.ts` that tags a journey failure message with the step it occurred in. The tests pin down the output format and the idempotency behavior.

## Key elements
- `describe('prefixWithStep')` contains three cases:
  - **Prefix format:** with a step name, the result is `[step: <step>]` on the first line and the original message on the next line.
  - **No step yet:** when the step is `undefined`, the message is returned unchanged.
  - **No double prefix:** if the message already carries a prefix (e.g. `prefixWithStep('boom', 'a')`) and is passed in again with a different step (`'b'`), it is returned unchanged. This covers the case where the event fires more than once for the same error.

## Relationships
- Imports `prefixWithStep` from `scripts/e2e/step-prefix.ts` and tests it directly. That is the only dependency besides `vitest`.

## Notes
- The re-prefix test shows the first step wins: a later step never overwrites an existing prefix.
