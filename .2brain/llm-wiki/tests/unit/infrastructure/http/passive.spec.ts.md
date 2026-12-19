---
source: tests/unit/infrastructure/http/passive.spec.ts
generated_at: 2026-12-19T12:20:18.646883+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/passive.spec.ts

## Purpose
Unit tests for `asPassive`, the helper that merges a "passive" marker header into request configs. Per the module doc, every self-made read (refresh, abilities, notifications sync) goes through it so the server does not count the request as the person acting.

## Key elements
- `describe('asPassive')`: the single test suite, with two cases:
  - **Empty config**: `asPassive()` returns `{ headers: { 'Session-Passive': 'true' } }`.
  - **Merge**: given `{ timeout: 5, headers: { 'X-Other': '1' } }`, the result keeps `timeout` and the existing `X-Other` header and adds `Session-Passive: 'true'`.

## Relationships
- This file has no graph neighbors.
- It imports `asPassive` from `@/infrastructure/http/passive.ts`, the unit under test, and `describe`, `expect` and `it` from `vitest`.

## Notes
- The header value is the string `'true'`, not a boolean.
- The tests cover only the empty-config and merge cases. They don't check what happens if the caller already sets `Session-Passive`.
