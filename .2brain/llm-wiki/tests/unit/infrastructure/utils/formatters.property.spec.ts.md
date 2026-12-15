---
source: tests/unit/infrastructure/utils/formatters.property.spec.ts
source_sha256: 0d80f968c7aebe76f91bea2916516e2057c42206c22b1567d585591eefda85e3
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:50:26.722354+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/formatters.property.spec.ts

## Purpose
Property-based tests (using `fast-check` under Vitest) for `src/infrastructure/utils/formatters.ts`. They assert rules that must hold for every input, such as never throwing, never returning blank, and the fallback-branch decision rules. This is the generative complement to the example-based `formatters.spec.ts`. The header says the layer exists because sampling a space that could have been covered exhaustively had already cost the repo mutation score in `response-schema-map.ts`.

## Key elements
- `RUN` — shared fast-check config: fixed seed `20_260_808` and `endOnFailure: true`. Every `fc.assert` passes it.
- `nullish()` — arbitrary yielding `null` or `undefined`, because the formatter signatures accept both.
- `amountText()` — arbitrary producing API-style signed decimal strings (0–4 places) via `fromMinor(BigInt(minor), scale)` from `@/infrastructure/utils/money`.
- `vi.mock('@/i18n')` — pins `getCurrentLocale()` to `'en'` so assertions don't depend on the machine's locale.
- `describe('formatText')` — properties:
  - never blank;
  - returns `EMPTY_VALUE` exactly for blank, `undefined`, or `EMPTY_VALUE` input;
  - returns non-blank input untrimmed;
  - idempotent.
- `describe('formatCurrency')` — properties:
  - returns `EMPTY_VALUE` iff the value is not a decimal string (checked with `isDecimal`);
  - never throws for any currency string;
  - a bad currency code still shows the amount rather than the fallback;
  - the displayed decimal places match the places in the input text.
- `describe('formatFlag')` — the result is `EMPTY_VALUE` for nullish, otherwise the true or false label. This guards against a `!value` bug that would treat `false` as nullish.
- `describe('formatDateTime')` and `describe('formatDate')` — never throw on any string, return `EMPTY_VALUE` for falsy input, and `formatDate` is never longer than `formatDateTime` for a valid ISO date.

## Relationships
The file has no graph neighbors. It imports `EMPTY_VALUE`, `formatCurrency`, `formatFlag`, `formatText`, `formatDateTime` and `formatDate` from `@/infrastructure/utils/formatters`. It imports `fromMinor` and `isDecimal` from `@/infrastructure/utils/money`. It mocks `@/i18n`.

## Notes
- Determinism rules: every run is seeded, and every counterexample found should be added as a regular `it()` regression case with its seed in a comment.
- `numRuns` comes from the `TEST_PROPERTY_RUNS` knob and is kept modest because these tests run on the pre-commit path. That path's frontend gate is already about 8.5 minutes.
- The header describes a split with `formatters.spec.ts`, the example-based suite that owns specific values (exact boundaries, shipped copy). Don't duplicate a fact already asserted there. Upload predicates are covered in a separate uploads property spec.
- `formatCurrency` is called with a `value as string | null | undefined` cast, because the property deliberately feeds it numbers and booleans.
- The "returns non-blank input unchanged" test wraps the value in spaces to catch a refactor that trims the return value.
