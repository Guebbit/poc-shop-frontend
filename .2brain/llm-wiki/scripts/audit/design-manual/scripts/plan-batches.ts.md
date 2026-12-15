---
source: scripts/audit/design-manual/scripts/plan-batches.ts
source_sha256: bac86b3202c0cd1366d209332df3f17d92d98a388dcb8580f283baf5966ff69c
context_sha256: 9303883886dfd82f67bb8fa2721ae52937aec51b50906486bbbd505630999183
generated_at: 2026-12-14T09:28:22.215092+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/plan-batches.ts

## Purpose
Pure planner that splits a design capture into batches small enough for a single reviewer's context. It groups shots by module and case, then packs cases into batches under an image-token ceiling and a tile-count ceiling. File reading and writing is left to the CLI in `plan.ts`.

## Key elements
- `BATCH_IMAGE_TOKENS` (60,000): the most image tokens one batch holds. It leaves room for about 40k of source and the reviewer's reasoning in a 200k context. The comment says the first full run may retune it.
- `BATCH_TILES` (20): the most tiles one batch holds.
- `BatchBudget`: `{ imageTokens, tiles }`, the two ceilings. The default budget is built from the constants above.
- `Batch`: `name`, `module`, `shotIds` (in run order), `tileCount`, `estimatedTokens`. The name is `<module>`, or `<module>-<n>` when the module needed several batches.
- `BatchPlan`: `{ batches, problem? }`. `batches` is empty exactly when `problem` is set.
- `groupByCase` (internal): groups shots by module, spec and case name, in run order. Each group sums its tile count and estimated tokens. All sizes and themes of one case stay together, so the reviewer sees phone and desktop side by side.
- `planBatches(manifest, budget?)`: the main export. It takes only `manifest.shots`.
  - For each case group, it appends to the module's most recent batch if both budgets still hold. Otherwise it opens a new batch.
  - After packing, modules with more than one batch get numbered names (`-1`, `-2`, ...).

## Relationships
- `manifest.ts`: supplies the types `DesignCaptureManifest` and `DesignShot` (`id`, `module`, `spec`, `caseName`, `tiles[].estimatedTokens`). This file imports only types from it.
- `plan.ts`: the CLI entry point that reads and writes the files around this pure function.
- `tests/unit/scripts/audit/plan-batches.spec.ts`: unit tests for the planner.
- `tests/unit/scripts/audit/design-stitch.spec.ts`: listed as a graph neighbor. Nothing in this file shows how the two interact.

## Notes
- A single case larger than a budget still gets a batch of its own. Cases are never split.
- An empty manifest returns `{ batches: [], problem: 'the manifest holds no shots: nothing was captured' }`, so an empty capture cannot pass quietly.
- Batches never mix modules. Only the module's latest batch is checked for fit, so later cases are never back-filled into earlier batches.
