---
source: scripts/lighthouse/update-baseline.ts
source_sha256: eb06c5f6f29199b7af830af595851928b4dc06eb2f5cce2c73cc0f88a729f72d
context_sha256: 53b86bc25e7c2f6fe629cc8f91ebf1b39dfe946b16b3f1ca8f459c70be9bb6be
generated_at: 2026-12-14T09:45:17.889730+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/update-baseline.ts

## Purpose
A small CLI script (run via `npm run test:lighthouse:baseline`) that ratchets the Lighthouse baseline file using the proposed baseline written by the last Lighthouse run. It writes the updated baseline to disk so the diff can be reviewed and committed as usual. The file's header comment points to a "baseline-and-ratchet" section of the Lighthouse build docs for more detail.

## Key elements
- **Top-level script body** (no exports). It runs immediately on execution:
  - If `PROPOSED_BASELINE_PATH` exists, it parses it as a `LighthouseBaseline`. It then calls `ratchet(readBaseline(), proposed.cases, proposed.environment, Object.keys(proposed.cases), proposed.generatedAt)`.
  - It writes the resulting `baseline` to `LIGHTHOUSE_BASELINE_PATH` as JSON with 4-space indentation and a trailing newline.
  - It logs a `[lighthouse-baseline]` summary of how many entries were added, improved and dropped.
  - If no proposed baseline exists, it prints an error telling the user to run `npm run test:lighthouse` first and sets `process.exitCode = 2`.

## Relationships
- Depends entirely on `scripts/lighthouse/baseline.ts`, which supplies:
  - `LIGHTHOUSE_BASELINE_PATH` and `PROPOSED_BASELINE_PATH`
  - `readBaseline` (loads the current baseline)
  - `ratchet` (merges the proposed cases into the current baseline and returns `{ baseline, added, improved, dropped }`)
  - the `LighthouseBaseline` type
- The proposed baseline file is produced by an earlier `npm run test:lighthouse` run. This script only consumes it.

## Notes
- Exit code 2 means there is no proposed baseline.
- All of the proposed baseline's case keys are passed to `ratchet`. The meaning of that argument is defined in `baseline.ts`.
- The proposed baseline file is not deleted or modified after use.
- It only writes the file. Committing is left to the user.
