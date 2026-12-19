---
source: tests/unit/scripts/audit/unused-locale-keys.spec.ts
generated_at: 2026-12-19T12:26:45.878118+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/unused-locale-keys.spec.ts

## Purpose

Vitest unit tests for the helper functions of the unused-locale-keys audit script. Each exported function from the scanner gets one focused test that checks its core behavior.

## Key elements

- `describe('leafPathsOf')`: checks that nested object keys are joined with `.`, and that an array value counts as a single leaf. `{ a: { b: 'x', c: ['p', 'q'] }, d: 'y' }` gives `['a.b', 'a.c', 'd']`.
- `describe('dynamicPrefixesOf')`: checks that a source string yields prefixes from a template literal (`` t(`generic.${code}`) `` gives `generic.`) and from a quoted string passed to a helper (`build('order-timeline.by-')` gives `order-timeline.by-`).
- `describe('unusedPaths')`: given a dictionary, a "haystack" source string, and a list of dynamic prefixes, checks that a key named nowhere is reported. A key named literally (`a.used`) is dropped. A key under a dynamic prefix (`generic.admin` under `generic.`) is also dropped. The expected result is `['a.dead']`.

## Relationships

Imports `leafPathsOf`, `dynamicPrefixesOf` and `unusedPaths` from `scripts/audit/unused-locale-keys/scan.ts`. That module is the only code under test. The spec does not touch the filesystem or any other module.

## Notes

- Each function has a single happy-path test, so edge cases are not covered here. Examples are empty dictionaries, nested arrays, and prefixes that overlap.
- The import uses a relative path four levels up (`../../../../scripts/...`).
