---
source: src/app/components/AppAnalyticsConsentBanner.vue
source_sha256: b4a3faf4f83d39c7994aa616840b4da714fcb6e8e404bd8b19b966a6c4845868
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:49:25.529970+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppAnalyticsConsentBanner.vue

## Purpose
A guest analytics-consent banner pinned to the bottom of the viewport. It asks visitors to accept or decline analytics. One answer covers usage statistics and, when Faro is configured, crash reports and page speed. The banner appears while the consent choice is `unknown`, or after the footer's "privacy choices" link reopens it. It only appears when Umami or Faro is configured.

## Key elements
- `useI18n()` supplies `t`, which translates every user-facing string under the `analytics-consent.*` keys.
- `consent` is the `useAnalyticsConsentStore()` instance. The template reads `consent.promptOpen` to decide visibility. It is deliberately not wrapped in `storeToRefs`.
- Outer `<div>` is rendered only when `isAnalyticsConsentEnabled() && consent.promptOpen`. It uses an opaque `bg-surface` background, `elevation-8`, fixed positioning at the bottom (`fixed inset-x-0 bottom-0`) and the `z-banner` layer.
- `<v-alert>` is a compact, tonal, tile-style info alert with `role="region"` and an aria-label from `analytics-consent.banner-label`. Its text is `analytics-consent.message` plus `analytics-consent.usage`, which always shows. `analytics-consent.crash-reports` is added only when `readFaroConfig() !== undefined`.
- The `#append` slot holds two identically styled tonal `v-btn`s:
  - Decline calls `consent.deny()`.
  - Accept calls `consent.grant()`.
- `data-test` hooks: `analytics-consent-banner`, `analytics-consent-decline` and `analytics-consent-accept`.

## Relationships
This file has no graph neighbors. It does not interact with other files in the dependency graph.

## Notes
- The banner is fixed to the viewport instead of sitting in the page flow. A `v-alert` in the flow slides under the fixed app bar, and the footer link must reveal the banner wherever the visitor clicked it.
- Accept and Decline share the same visual style on purpose. A visibly weaker refusal would not count as freely given consent (CNIL and EDPB cookie-banner taskforce).
- The usage-statistics sentence is always shown because a "yes" also reaches the server, whose own statistics this page cannot see.
