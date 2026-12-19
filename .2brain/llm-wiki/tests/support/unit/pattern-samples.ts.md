---
source: tests/support/unit/pattern-samples.ts
source_sha256: f5ac9dacc52a4d36bda8ba0feedd1d03797db1d940c609d55844dd1872d7907f
context_sha256: 82f4ea1aa49a27de30b2d81f744d898993acfb347053778506a1dc32ce2f68fc
generated_at: 2026-12-19T12:12:59.633776+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/pattern-samples.ts

## Purpose
A lookup table of known-good sample strings for `pattern` regexes that the API contract (`openapi.yaml`) declares but that a generator can't build a matching value for by itself. It is shared by every generator that walks the contract. A tricky pattern is registered once, and a generator that finds no entry fails loudly instead of emitting a value the contract forbids. The file is a fork of a backend file of the same name and is not kept in step with it.

## Key elements
- `PATTERN_SAMPLES` (module-private): a `Record<string, string>` keyed on the regex source exactly as `openapi.yaml` writes it. Entries cover:
  - Locale (`'it'`)
  - CountryCode (`'IT'`)
  - CurrencyCode (`'EUR'`)
  - Id (an ObjectId-shaped `'65dc8a99604c307b702b5ccc'`)
  - Several identifier-shaped patterns (`'abc'` or `'it'`)
  - An https-only URL (`'https://example.com/hook'`)
- `sampleForPattern(source)`: the only export. It returns the registered sample for a regex source, or `undefined` if there is no entry.

## Relationships
- Neighbor `tests/support/unit/contract-data.ts` is the contract-driven side of the test support code. Generators of that kind are the intended consumers of `sampleForPattern`, but this file doesn't import it or any other module. The dependency link comes from the consumer's side.

## Notes
- Keys must match the contract's regex source character for character. The same key also matches `RegExp.source` on the generated zod schema, so the contract-walking and zod-walking generators both find the same entry.
- The `\w` key (`'^[\\w-]+$'`) is how the generated zod schema spells `[A-Za-z0-9_]`, so it sits next to the explicit `'^[A-Za-z0-9_-]+$'` entry.
- Samples are chosen to satisfy business rules as well as the contract. `EUR` is the shop's own currency, so it passes the refund and checkout rules that compare currency with the payment's. The Id sample is ObjectId-shaped, so the backend would accept it.
- A pattern missing from the table returns `undefined`. Callers are expected to treat that as an error and not make up a value.
