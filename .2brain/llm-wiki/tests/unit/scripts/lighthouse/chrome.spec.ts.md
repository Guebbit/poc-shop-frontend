---
source: tests/unit/scripts/lighthouse/chrome.spec.ts
source_sha256: 1dee7f0049825cceb188edf7e9273220a9640f84bcce2bd1e670dbf6e198df98
context_sha256: bd2b5d742f1a5d8df1dbd18129bb99eea3af7d71b6876bc4361758729aaba9fb
generated_at: 2026-12-14T15:04:49.205819+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/chrome.spec.ts

## Purpose
Vitest unit tests for the Lighthouse runner's Chrome launch flags (`scripts/lighthouse/chrome.ts`) and Lighthouse settings (`scripts/lighthouse/settings.ts`). They pin down the network egress lock, the sandbox behavior, the audited categories, and the phone emulation profile so these can't drift unnoticed.

## Key elements
- **`describe('chromeFlags')`**
  - Egress lock: for both `{ root: true }` and `{ root: false }`, the flags must contain `--proxy-server=127.0.0.1:9` and `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1`.
  - Sandbox: `--no-sandbox` is present only when `root` is true.
- **`describe('lighthouseFlags')`** (called with port `9222`)
  - `enableErrorReporting` is `false`.
  - `onlyCategories` equals `['performance', 'best-practices', 'seo']`.
  - `skipAudits` equals `['cache-insight']`.
  - `screenEmulation` deep-equals Lighthouse's own `screenEmulationMetrics.mobile`.

## Relationships
- Imports `chromeFlags` from `scripts/lighthouse/chrome.ts` and tests its output.
- Imports `lighthouseFlags` from `scripts/lighthouse/settings.ts` and tests its output.

## Notes
- The mobile-emulation test is described as keeping `viewports.ts`'s phone profile equal to Lighthouse's preset, which is the profile its simulated throttling is calibrated to. `viewports.ts` is not imported here. The test checks `lighthouseFlags(...).screenEmulation` against the preset.
- The reference preset (`screenEmulationMetrics`) is imported via a relative path into `node_modules/lighthouse/core/config/constants.js`, so it depends on that internal file location.
