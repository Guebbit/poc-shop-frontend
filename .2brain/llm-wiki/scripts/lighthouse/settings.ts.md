---
source: scripts/lighthouse/settings.ts
source_sha256: e25ea6d0e303025ba6cf79618fc06d88b2bca85c962db65fed2eb140222d679b
context_sha256: ca31e2aa02b75a9999e06434744d3ef55215fe3cbd88c74902b0fd060d216247
generated_at: 2026-12-14T09:44:57.456522+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/settings.ts

## Purpose
Pure-data module that defines what Lighthouse is told to do: the mobile phone profile, which categories are audited, which audits are skipped, and flags that keep the run quiet. It is kept free of side effects so a unit test can pin the profile to Lighthouse's own preset. The module header says the reasoning behind the choices is documented in a separate docs page, which this page does not link to.

## Key elements
- `CATEGORIES`: `['performance', 'best-practices', 'seo']` (as const). Accessibility is deliberately excluded because the axe-core sweep already covers it, and more broadly.
- `SKIPPED_AUDITS`: `['cache-insight']` (as const). Skipped because it would grade the preview server's caching rather than the app's. nginx owns the cache headers (`docker/nginx.conf`).
- `lighthouseFlags(port)`: returns the flags for one `lighthouse(url, flags, config, page)` call. The return type is `Flags & Pick<CliFlags, 'enableErrorReporting'>`. It sets:
  - `port`: the DevTools port of the Chrome the runner launched.
  - `output: 'html'` and `logLevel: 'error'`.
  - `enableErrorReporting: false`, making explicit that the Node API never asks Sentry anything.
  - `formFactor: 'mobile'` and `throttlingMethod: 'simulate'`.
  - `screenEmulation`: mobile, `disabled: false`, `deviceScaleFactor: 1.75` (Lighthouse's Moto G Power ratio), with width and height taken from `REPORT_VIEWPORTS['lighthouse-mobile']`.
  - `onlyCategories` and `skipAudits`: copies of the two constants above.

## Relationships
- `scripts/e2e/viewports.ts`: supplies `REPORT_VIEWPORTS['lighthouse-mobile']`, the only source of screen width and height.
- `scripts/lighthouse/collect.ts`: the neighbor that would consume these settings. The file's own comments describe the flags as the input to a `lighthouse(...)` call against a Chrome the runner launched, but the neighbor's code is not shown here.
- `tests/unit/scripts/lighthouse/chrome.spec.ts`: a related unit test. The module doc says the data is kept pure so a test can pin the profile to Lighthouse's preset.

## Notes
- Throttling (`mobileSlow4G`, `simulate`) and the user agent come from Lighthouse's own mobile defaults. Only the screen size is overridden here.
- `deviceScaleFactor` is not arbitrary. `image-size-responsive` is calibrated to it.
- The constants are `as const` tuples, so `lighthouseFlags` spreads them into fresh mutable arrays.
