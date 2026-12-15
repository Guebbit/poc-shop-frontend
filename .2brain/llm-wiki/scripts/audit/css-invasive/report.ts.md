---
source: scripts/audit/css-invasive/report.ts
source_sha256: a3b58f029c553845a2aea2661efafd275c087e1dd796dccd1abbd2b916b2410a
context_sha256: e8e504b317f320954a00dff3beca66fc60d8adb9de0523e2c848ad9351ec2f71
generated_at: 2026-12-14T09:26:24.240466+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/css-invasive/report.ts

## Purpose
CLI entry point for `npm run audit:css`. It runs the invasive-CSS scan and prints every hit, either as a human-readable report or, with `--json`, as a single JSON document that an agent can use to plan fixes. It is a reporting tool and not a gate: the gate is the css-invasiveness cross-cutting spec.

## Key elements
- `flags`: a `Set` of the CLI arguments (`process.argv.slice(2)`). Only `--json` is checked.
- `countsByCheck(findings)`: returns a count per `CheckId`. It is seeded from every key in `CHECKS`, so checks with zero hits still appear.
- `humanHit(finding)`: formats one hit as a three-line block:
  - `file:line  [check]  anchor`
  - the snippet
  - `fix: ...`
- `print(findings)`: writes the output.
  - With `--json`, it writes `{ total, counts, hits }` as indented JSON.
  - Otherwise it writes the hit blocks, then a "Hits per check:" list that skips checks with zero hits, then the total.
- Top-level `scanApp().then(print).catch(...)`: runs the scan and prints the result.

## Relationships
- Imports `CHECKS`, `scanApp`, and the types `CheckId` and `CssFinding` from `./scan`. `scan.ts` does the detection and this file only formats its findings.
- `tests/unit/scripts/e2e/layout-findings.spec.ts` is a graph neighbor. Nothing in this file's content shows how the two interact.

## Notes
- Exit codes: 0 after a completed scan, even when hits are found. If the scan throws, it writes `audit:css: <stack or message>` to stderr and exits 2.
- The `--json` output contains the same hits as the human report, plus `total` and `counts`.
- In human mode with no findings, the output is an empty block followed by the "Hits per check:" header and `0 total`.
