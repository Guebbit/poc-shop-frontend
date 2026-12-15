---
source: tests/unit/scripts/audit/unused-locale-keys.spec.ts
generated_at: 2026-12-14T14:56:58.955566+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/unused-locale-keys.spec.ts

## Purpose
Vitest unit tests for the pure helper functions of the unused-locale-keys audit script. They pin down how translation dictionaries are flattened into key paths, how dynamic key prefixes are detected in source text, and how unused keys are determined.

## Key elements
- `describe('leafPathsOf')` — checks that nested objects are flattened to dot-joined paths and that an array counts as a single leaf. For example, `{ a: { b: 'x', c: ['p', 'q'] }, d: 'y' }` gives `['a.b', 'a.c', 'd']`.
- `describe('dynamicPrefixesOf')` — checks that a prefix is extracted from a template literal (`` t(`generic.${code}`) `` gives `generic.`) and from a quoted string passed to a helper (`build('order-timeline.by-')` gives `order-timeline.by-`).
- `describe('unusedPaths')` — given a dictionary, a source "haystack" string, and a list of dynamic prefixes, checks that a key named literally (`a.used`) is dropped. A key under a dynamic prefix (`generic.admin` under `generic.`) is also dropped. A key nothing references (`a.dead`) is returned.

## Relationships
Imports `leafPathsOf`, `dynamicPrefixesOf`, and `unusedPaths` from `scripts/audit/unused-locale-keys/scan.ts`, which is the only module under test. The tests use inline fixtures and do not touch the filesystem.

## Notes
- Each function has a single test case, so edge cases are not covered here.
- The tests state that arrays are leaves, so individual array elements are never reported as separate keys.
