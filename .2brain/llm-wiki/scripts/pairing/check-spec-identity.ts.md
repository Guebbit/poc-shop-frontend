---
source: scripts/pairing/check-spec-identity.ts
source_sha256: 8e0def8448603f28c9b62144bc2140948ae14498c36f8c24da43349574a5b330
context_sha256: e51332a8bacd42d9f1d7e5bcf9e38c4c00740002749343064cc5fd8e96bd56d4
generated_at: 2026-12-14T09:47:01.839165+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/check-spec-identity.ts

## Purpose
CLI entry point for the cross-repo contract check (`npm run check`). It verifies that a set of shared files, plus the "audit twin" files (`RULES.md`, `check-clean.ts`), are identical between this repo and its paired sibling backend checkout. It runs in CI (`ci.yml` checks out the sibling and passes `BACKEND_PATH`), as part of `npm run complete`, and standalone.

## Key elements
- **`siblingRoot`**: the backend checkout path from `resolveBackendPath()` (shell `BACKEND_PATH`, then `.env`'s, then the sibling-directory default).
- **Missing-sibling branch**: if `siblingRoot` doesn't exist, it prints guidance. Under `CI` it exits 2; otherwise it warns "SKIPPED" and exits 0.
- **`comparisons` / `problems`**: `compareSharedFiles` results, formatted by `formatSharedFileProblems`. Any problem exits 1.
- **`twinProblems`**: `compareAuditTwin` results, formatted by `formatAuditTwinProblems`. Any problem exits 1.
- **Success output**: logs that `SHARED_FILES.length` shared files and the audit twin files are identical to the sibling (as `THIS_REPO`).

## Relationships
- `paired-backend-path.ts`: provides `resolveBackendPath()` and `DEFAULT_BACKEND_PATH` (used in the guidance message).
- `spec-identity.ts`: provides `compareSharedFiles`, `formatSharedFileProblems`, `SHARED_FILES` and `THIS_REPO`.
- `audit-twin.ts`: provides `compareAuditTwin` and `formatAuditTwinProblems` for the twin-file comparison.
- `docs/reference/package-scripts.md`: the npm script documentation for the commands that invoke this check.

## Notes
- Exit codes are the interface: `0` identical (or skipped locally), `1` contracts forked or a shared file missing on one side, `2` sibling not found in CI. Code 2 marks an environment problem rather than a contract problem.
- The local leniency exists so the pre-commit gate (`npm run complete`) stays usable for someone who cloned only one half of the pair. It is disabled when `CI` is set because a missing sibling there means a misconfigured workflow and could hide a real fork.
- The script runs top-level with no exported functions, so importing it executes the check.
- The shared-file comparison runs first. If it fails, the audit twin check is never reached.
- `.env` is read by `resolveBackendPath()` because `npm run` doesn't load it.
