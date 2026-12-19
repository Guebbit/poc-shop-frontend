---
source: src/app/components/AppAnalyticsConsentBanner.vue
generated_at: 2026-12-19T10:57:59.460763+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppAnalyticsConsentBanner.vue

## Purpose
A guest analytics-consent banner pinned to the bottom edge of the viewport. It appears while the consent choice is `unknown`, or after the footer's "privacy choices" link reopens it, and only when Umami or Faro is configured. One answer covers all analytics types, so the text names usage statistics always, and crash reports and page speed when Faro is configured.

## Key elements
- `<script setup>` with `useI18n()`: provides `t` for all banner strings under the `analytics-consent.*` keys.
- `consent` (`useAnalyticsConsentStore()`): the guest consent store. The template reads `consent.promptOpen` directly, without `storeToRefs`.
- `isAnalyticsConsentEnabled()`: together with `consent.promptOpen`, gates the whole banner with `v-if`.
- `readFaroConfig()`: when it returns something other than `undefined`, the template adds the `crash-reports` sentence.
- Wrapper `div`: `bg-surface elevation-8 fixed inset-x-0 bottom-0 z-banner`.
- `v-alert`: `info`, `tonal`, `compact`, `tile`, with `role="region"` and an aria-label from `analytics-consent.banner-label`. Its text is `message` plus `usage`, and optionally `crash-reports`.
- Decline and Accept `v-btn`s in the alert's `#append` slot call `consent.deny()` and `consent.grant()`. Their test hooks are `data-test="analytics-consent-decline"` and `data-test="analytics-consent-accept"`. The banner has `data-test="analytics-consent-banner"`.

## Relationships
No dependency-graph neighbors are listed for this file. From the file's own imports and comments:
- It imports `useAnalyticsConsentStore` and `isAnalyticsConsentEnabled` from `@/infrastructure/analytics-consent.ts`. Accept and Decline persist through the store. According to the file's comments, the http layer's `onRequest` interceptor reads the same store to decide whether an anonymous request carries the `Analytics-Consent` header.
- It imports `readFaroConfig` from `@/infrastructure/observability/config.ts`, which decides whether the crash-report and page-speed text is shown.
- The footer's "privacy choices" link reopens the banner. This is described in the file's comments, and the link is not imported here.

## Notes
- The banner is `fixed` rather than in the page flow, for two reasons. A `v-alert` in the flow slides under the fixed app bar. The footer link must also show the banner wherever the visitor clicked it. The opaque `bg-surface` wrapper keeps the tonal alert readable over scrolling content.
- Accept and Decline deliberately share the same look (`variant="tonal"`, `size="small"`). A visibly weaker refusal would not be freely given consent, per the CNIL and EDPB cookie-banner taskforce guidance cited in a template comment.
- The `usage` sentence always shows because consent also reaches the server, whose statistics the page cannot see.
