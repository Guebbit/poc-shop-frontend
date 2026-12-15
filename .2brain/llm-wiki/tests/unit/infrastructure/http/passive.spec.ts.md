---
source: tests/unit/infrastructure/http/passive.spec.ts
generated_at: 2026-12-14T14:47:01.470017+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/passive.spec.ts

## Purpose
Unit tests for `asPassive`, the helper that merges a `Session-Passive: true` header into a request config. Self-made reads (refresh, abilities, notifications sync) go through it so the server does not count them as the person acting.

## Key elements
- `describe('asPassive')`: the single test suite, importing `asPassive` from the module under test (`src/infrastructure/http/passive.ts`, referenced via the `@/infrastructure/http/passive.ts` alias).
- Test "adds the header to an empty config": `asPassive()` with no argument returns `{ headers: { 'Session-Passive': 'true' } }`.
- Test "keeps what the caller already set, headers included": given `{ timeout: 5, headers: { 'X-Other': '1' } }`, the result keeps `timeout` and `X-Other` and adds `Session-Passive: 'true'` alongside them.

## Relationships
No graph neighbors. The file depends only on `vitest` and the module under test.

## Notes
- The header value is the string `'true'`, not a boolean.
- The tests check only the empty case and the merge with existing `headers` and other config keys. They don't cover a caller-supplied `Session-Passive` header or immutability of the input.
