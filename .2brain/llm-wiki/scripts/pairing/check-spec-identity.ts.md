---
source: scripts/pairing/check-spec-identity.ts
source_sha256: 40d629feb2588125c3727886c729247f9e1688e7560a3dbab0a089b09a7bf40e
context_sha256: de7e834f3c9f689051d070e4234bced31c94ddf37647729b13b31ec3b8746505
generated_at: 2026-12-19T10:56:08.858564+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/check-spec-identity.ts

## Purpose
CLI entry point for the cross-repo contract check (`npm run check:pairing`). It compares a set of shared files, plus the "audit twin" files, between this repo and its paired backend checkout, and fails if they have forked. It runs in `ci.yml` (which checks out the sibling repo and passes `BACKEND_PATH`), in `npm run complete`, and on its own.

## Key elements
- **`siblingRoot`**: the backend checkout path, from `resolveBackendPath()`. The order is the shell's `BACKEND_PATH`, then `.env`'s, then the default sibling-directory convention.
- **Missing-sibling guard**: if `siblingRoot` doesn't exist, it prints guidance and exits. The exit code depends on whether `CI` is set (see exit codes below).
- **`comparisons` / `problems`**: runs `compareSharedFiles(siblingRoot)` and formats the result with `formatSharedFileProblems`. Any mismatch exits 1.
- **`twinProblems`**: runs `compareAuditTwin` and `formatAuditTwinProblems` (covering `RULES.md` and `check-clean.ts`) after the shared-file check passes. Any mismatch exits 1.
- **Success output**: logs how many shared files, plus the twin files, match `siblingRoot`. The message includes `THIS_REPO`.

### Exit codes
| Code | Meaning |
|---|---|
| 0 | Contracts are identical, or the sibling is absent on a developer machine (the check is skipped with a warning). |
| 1 | The files have forked, or a shared file is missing on one side. |
| 2 | The sibling checkout is missing and `CI` is set, so the workflow is misconfigured. |

## Relationships
- `./spec-identity`: supplies `compareSharedFiles`, `formatSharedFileProblems`, `SHARED_FILES` and `THIS_REPO`.
- `./audit-twin`: supplies `compareAuditTwin` and `formatAuditTwinProblems` for the second comparison pass.
- `./paired-backend-path`: supplies `resolveBackendPath` and `DEFAULT_BACKEND_PATH`. The default path is used in the "clone it beside this repo" message.

## Notes
- Exit code 2 is separate from 1 on purpose. It signals an environment problem ("can't see the other repo"), not contract drift.
- A missing sibling is non-fatal locally because `npm run complete` is the pre-commit gate. Hard-failing would make it unusable for anyone who cloned only one half of the pair. The leniency is turned off under `CI`, where a missing sibling could otherwise hide a real fork.
- `resolveBackendPath()` reads `.env` itself, because `npm run` does not load it.
- The twin comparison only runs if the shared-file comparison passed. Both are top-level script code, so importing this file runs the check and may call `process.exit`.
