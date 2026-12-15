---
source: scripts/audit/unused-locale-keys/report.ts
source_sha256: a910a2743a9e578f88496c84eb30031c6245fd48a49fab5a3d3ddd5ca8eed5b4
context_sha256: 390540eb6e160d1a2dcce04070fb46f0eb2ece56eefc76c471d5449116b03069
generated_at: 2026-12-14T09:29:27.444881+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/unused-locale-keys/report.ts

## Purpose
A tsx CLI script, run via `npm run audit:locale-keys`, that prints every locale key nothing reads. It is a report, not a gate: it always exits 0 and edits nothing.

## Key elements
- **Top-level script body**: calls `scanLocaleKeys()` and destructures `{ unused, files }` from the result.
- **Per-key output**: prints each entry of `unused` on its own line with `console.info`.
- **Summary line**: prints `N unused key(s) across M file(s).`, after a blank line.
- It has no exports. The `#!/usr/bin/env tsx` shebang makes it directly executable.

## Relationships
- Imports `scanLocaleKeys` from `./scan` (`scan.ts`). That module does the actual scanning. This file only formats and prints its result.
- It relies on `scanLocaleKeys` returning `unused`, which is iterable and has a `.length`, and `files`, which is a count.

## Notes
- It never fails the process, so it can't be used as a CI check in its current form.
- The numbers are converted with `String(...)` before being put in the template string.
