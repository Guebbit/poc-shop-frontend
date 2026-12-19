---
source: scripts/audit/design-manual/scripts/plan.ts
generated_at: 2026-12-19T10:46:59.107657+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/plan.ts

## Purpose
A CLI script (`npm run audit:design:plan -- [scope]`) that plans the review batches for the most recent design capture. It reads the capture's manifest, groups the matching shots into batches, writes the planned batches beside the manifest, and prints a summary line per batch.

## Key elements
- **`scope`**: the first CLI argument (`process.argv[2]`), or `''`. It is either a module name or a substring of a spec path. An empty scope selects every shot.
- **Manifest loading**: reads `manifest.json` from `CAPTURE_DIR` and casts it to `DesignCaptureManifest`. The script exits 1 with a "run the capture first" message if the file doesn't exist.
- **Shot filtering**: keeps a shot when `scope === ''`, `shot.module === scope`, or `shot.spec.includes(scope)`.
- **Batch planning**: calls `planBatches({ shots })`, which returns `{ batches, problem }`.
- **Output**: creates `CAPTURE_DIR` if needed and writes a `batches.json` file there as JSON with 4-space indent. It then prints `name: N shots, N tiles, ~N tokens` for each batch (from `shotIds.length`, `tileCount` and `estimatedTokens`).

## Relationships
- **`./manifest`**: supplies `CAPTURE_DIR` (the folder the manifest is read from and the output is written to) and the `DesignCaptureManifest` type, which is the capture lane's contract.
- **`./plan-batches`**: supplies `planBatches`, which does the batching. This script only filters, handles errors and does I/O.

## Notes
- It exits 1 when `planBatches` returns a `problem`, and the message includes the scope if one was given. The stated intent is that an empty capture can't look like a clean review.
- It has no exports and runs on import (top-level code with a `tsx` shebang).
- The manifest is parsed without validation, so a malformed manifest fails at runtime.
