---
source: tests/unit/infrastructure/http/passive.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:47:01.470017+00:00
=======
source_sha256: ea55881159f362be566d238212396153e82656c994b763f98a29e2350e782e65
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:38:24.148495+00:00
>>>>>>> core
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
<<<<<<< HEAD
No graph neighbors. The file depends only on `vitest` and the module under test.

## Notes
- The header value is the string `'true'`, not a boolean.
- The tests check only the empty case and the merge with existing `headers` and other config keys. They don't cover a caller-supplied `Session-Passive` header or immutability of the input.
=======
- This file has no graph neighbors. It only imports `asPassive` from the module it tests and `describe`, `expect` and `it` from `vitest`.

## Notes
- The header is `Session-Passive` and its value is the string `'true'`.
- Merging preserves existing config fields and existing headers. The tests don't cover a caller-supplied `Session-Passive` header, so what happens in that case is unspecified here.
>>>>>>> core
