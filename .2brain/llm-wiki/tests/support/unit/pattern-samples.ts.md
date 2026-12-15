---
source: tests/support/unit/pattern-samples.ts
generated_at: 2026-12-14T14:34:40.699084+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/pattern-samples.ts

## Purpose
A single lookup table of known-good sample strings for regex `pattern`s that the OpenAPI contract declares but that a generator cannot synthesize a value for on its own. Every generator that walks the contract shares this one table, so a tricky pattern is registered once. A generator that finds no entry is meant to fail loudly instead of emitting a value the contract forbids. It is a fork of the paired backend's `tests/support/pattern-samples.ts` (in the backend repository, not this one) and is not kept in sync with it.

## Key elements
- `PATTERN_SAMPLES` (module-private `Record<string, string>`): maps a regex source, written exactly as `openapi.yaml` writes it, to a valid sample. Entries:
  - Locale (BCP 47 language tag): `'it'`
  - CountryCode (ISO 3166-1 alpha-2): `'IT'`
  - CurrencyCode (ISO 4217): `'EUR'`
  - Id: an ObjectId-shaped value, `'65dc8a99604c307b702b5ccc'`
  - Identifier-shaped patterns (`^[a-z0-9][a-z0-9-]*$`, `^[a-z]{2}$`, `^[A-Za-z0-9_-]+$`, `^[\w-]+$`): `'abc'`, or `'it'` for the two-letter pattern
  - An https-only URL: `'https://example.com/hook'`
- `sampleForPattern(source)`: exported lookup. It returns the registered sample, or `undefined` when the pattern has no entry.

## Relationships
`contract-data.ts` is the only listed neighbor. The file's own text doesn't show how the two interact, but the module doc says the table serves "every generator that walks the contract".

## Notes
- Keys must match the regex source character for character. Both the contract and the generated zod schema must produce the same string. The `\w` entry (`'^[\\w-]+$'`) exists because zod spells `[A-Za-z0-9_]` that way.
- `undefined` is the "no entry" signal. Callers are expected to treat it as an error instead of inventing a value.
- Sample choices go beyond contract validity on purpose:
  - `'EUR'` is the shop's own currency, so payloads also pass the refund and checkout rules that compare it with the payment's currency.
  - The ObjectId-shaped Id is one this backend would accept, not just one the contract allows.
