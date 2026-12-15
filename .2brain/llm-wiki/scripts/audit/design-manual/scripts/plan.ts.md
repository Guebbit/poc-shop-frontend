---
source: scripts/audit/design-manual/scripts/plan.ts
generated_at: 2026-12-14T09:28:32.698761+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/plan.ts

## Purpose
CLI entry point (`npm run audit:design:plan -- [scope]`, run via `tsx`) that plans the review batches for the most recent design capture. It reads the capture's manifest file, filters the shots by an optional scope, delegates batching to `planBatches`, writes a batches file next to the manifest and prints a one-line summary per batch.

## Key elements
- `scope` — first CLI argument (`process.argv[2]`), or `''`. Empty means all shots.
- `manifestFile` — the `manifest.json` path inside `CAPTURE_DIR`. If it is missing, the script writes an error asking the user to run the capture first and exits 1.
- `manifest` — the parsed manifest, cast to `DesignCaptureManifest`. There is no runtime validation.
- Shot filter — keeps a shot when the scope is empty, when `shot.module === scope`, or when `shot.spec` contains the scope as a substring.
- `planBatches({ shots })` — returns `{ batches, problem }`. A defined `problem` is written to stderr (with the scope appended when one was given) and the script exits 1.
- Output — creates `CAPTURE_DIR` if needed and writes the `batches.json` output as JSON with 4-space indent. It then prints `name: N shots, N tiles, ~N tokens` for each batch, using `shotIds.length`, `tileCount` and `estimatedTokens`.

## Relationships
- `./manifest` provides `CAPTURE_DIR` (where the manifest is read and the batches output is written) and the `DesignCaptureManifest` type, which is the contract with the capture step.
- `./plan-batches` provides `planBatches`, which holds the batching logic and reports an empty or invalid plan through `problem`. This file only handles I/O, filtering and reporting.

## Notes
- It exits 1 when nothing is planned, so an empty capture or a scope that matches nothing cannot pass as a clean review. The empty-plan check itself is reported by `planBatches` through `problem`.
- All work runs at module top level, so importing the file executes it. It is meant to be run as a script only.
- Scope matching is a plain substring test on the spec path, so short scopes can match more specs than intended.
