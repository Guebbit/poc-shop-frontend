---
source: scripts/pairing/audit-twin.ts
source_sha256: ff0c7f1025c77e0cc0d54fcf0bac588e3e9a53ef89f67ddb143978c551a06456
context_sha256: ee2b6f568933f52b36fb52a410ab674d5fac8d7f3bf423566ff2ee2be18934a4
generated_at: 2026-12-14T09:46:55.578253+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/audit-twin.ts

## Purpose
Checks that the audit files `scripts/audit/RULES.md` and `scripts/audit/check-clean.ts` are the same in this repo and its sibling repo (the frontend), so an audit rule changed on one side can't silently fork. It is kept separate from the `SHARED_FILES` list, which holds files this repo produces and copies across. These two files are authored on either side. The frontend carries a byte-identical copy of this file.

## Key elements
- `AUDIT_TWIN_FILES` – the two paths compared: `scripts/audit/RULES.md` and `scripts/audit/check-clean.ts`.
- `PER_REPO_MARKER` – the string `<!-- per-repo -->`. A line containing it is excluded from the comparison.
- `AuditTwinProblem` – `{ file, status }`, where `status` is `'drift'`, `'missing-here'` or `'missing-there'`.
- `comparableText(text)` – splits on newlines, drops lines containing the marker, and rejoins. It is applied to both files, not only the Markdown one.
- `compareAuditTwin(siblingRoot, here = process.cwd())` – for each twin file, reports `missing-here` or `missing-there` if a copy is absent. Otherwise it compares the `comparableText` of both copies and reports `drift` if they differ. It returns an empty array when the pair agrees.
- `formatAuditTwinProblems(problems, siblingRoot)` – builds the failure message, or an empty string when there are no problems. The message lists each `file: status` and tells the reader to make the change in both repos or mark a legitimately differing line with the marker.

## Relationships
- `tests/unit/scripts/pairing/audit-twin.spec.ts` – the unit test for this module.
- `scripts/pairing/check-spec-identity.ts` – a sibling in the pairing scripts directory. Nothing in this file shows a direct call between the two.

## Notes
- The check checks a missing local file before a missing sibling file, so a file absent from both reports `missing-here`.
- Comparison is exact string equality after the marker lines are removed. Other differences, such as whitespace, count as drift.
- Per the file's header, the marker is meant for the lines of `RULES.md` that may legitimately differ (the report root and the mutation commands).
- The file doesn't set a default `siblingRoot`. Callers must supply it.
