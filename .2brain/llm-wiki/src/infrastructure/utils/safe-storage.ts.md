---
source: src/infrastructure/utils/safe-storage.ts
source_sha256: ceb88d8af319ebd3ca02a469acbdcd89718f5c98000d001123fba4c398858f4c
context_sha256: 2a4b8df7f33caa848982824cc63f6076fdb403471cffdb2c992a71798564b627
generated_at: 2026-12-14T10:03:49.632307+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/safe-storage.ts

## Purpose
Wraps Web Storage (`localStorage` / `sessionStorage`) and `JSON.parse` so callers never have to handle exceptions. Both can throw (blocked storage, full quota, malformed text), and every caller treats a throw as "nothing saved", so the `try/catch` lives here once and the helpers return `undefined` or do nothing instead.

## Key elements
- `StorageKind` — `'local' | 'session'`; selects the storage area.
- `area(kind)` (private) — resolves the `Storage` object lazily, since merely touching `localStorage` can throw.
- `parseJsonSafe(raw)` — `JSON.parse` that returns `undefined` on invalid JSON. The result is typed `unknown`, so callers must validate it.
- `readJson(kind, key)` — reads a key and parses it. Returns `undefined` if the key is missing, the value isn't JSON, or storage is unavailable.
- `writeJson(kind, key, value?)` — saves `JSON.stringify(value)` under the key. An `undefined` value removes the key. Failures (blocked or full storage) are silently swallowed.
- `removeByPrefix(kind, prefix)` — removes every key in the area that starts with `prefix`. Does nothing if storage is blocked.

## Relationships
- `tests/cross-cutting/module-map.spec.ts` is the only listed neighbor. The file itself shows no imports or exports tied to it, so the link is presumably a cross-cutting module-map check that covers this file.

## Notes
- Failure is intentionally invisible. `writeJson` treats the stored data as a convenience copy and the app keeps working from memory, so a failed save only costs the next visit.
- `null` from `getItem` (no key) and unparseable text both become `undefined`, so callers can't tell "missing" from "corrupt".
- Each `try/catch` carries an `eslint-disable no-restricted-syntax` comment. This suggests the project restricts `try/catch` generally and this module is the sanctioned place for it.
