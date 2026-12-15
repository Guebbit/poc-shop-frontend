---
source: tests/unit/app/analytics-consent-banner.spec.ts
generated_at: 2026-12-14T14:35:24.866606+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/analytics-consent-banner.spec.ts

## Purpose
Vitest unit tests for `AppAnalyticsConsentBanner`, the analytics consent banner component. They cover its three states: hidden when neither Umami nor Faro is configured, shown while the guest's choice is `unknown` (or the prompt is reopened), and hidden once the prompt closes after Accept or Decline.

## Key elements
- **Mocked consent store** (`src/infrastructure/analytics-consent.ts`): `useAnalyticsConsentStore` returns getters for `choice` and `promptOpen`, plus the `grant` and `deny` spies. `isAnalyticsConsentEnabled` returns the `flagEnabled` variable.
- **Mocked observability config** (`src/infrastructure/observability/config.ts`): `readFaroConfig` returns a collector URL only when `faroConfigured` is true. `readUmamiConfig` always returns `undefined`.
- **Mocked `vue-i18n`**: `useI18n().t` returns the key unchanged, so assertions match i18n keys such as `analytics-consent.usage` and `analytics-consent.crash-reports`.
- **`mountBanner()`**: mounts the component with a real Pinia and the real Vuetify plugin.
- **`beforeEach`**: resets the flag to enabled, Faro to off, `choice` to `unknown`, `promptOpen` to true, and clears the `grant` and `deny` spies.
- **Test cases**:
  - Renders nothing when the feature flag is off.
  - Shows the crash-reports sentence only when Faro is configured.
  - Always shows the usage sentence, even when Faro is absent.
  - Shows the banner when the choice is `unknown`.
  - Shows the banner again when an answered visitor reopens the prompt.
  - Hides the banner when `promptOpen` is false after a grant or a deny.
  - Clicking Accept calls only `grant()`, and clicking Decline calls only `deny()`.
  - Gives Accept and Decline the same visual weight.

## Relationships
No graph neighbors are listed. The test imports the component under test, `AppAnalyticsConsentBanner.vue`, and the Vuetify plugin (`@/ui/vuetify`). It mocks the consent store and the observability config modules named above.

## Notes
- Visibility depends on `promptOpen`, not on `choice` alone. A `granted` choice still shows the banner if `promptOpen` is true.
- The mock store exposes `choice` and `promptOpen` through getters over the mutable `consentChoice` and `promptOpen` objects, so tests can change state before mounting.
- Elements are located by `data-test` attributes: `analytics-consent-banner`, `analytics-consent-accept` and `analytics-consent-decline`.
- The "same weight" test compares the sorted `v-btn--variant*` and `bg-*` classes of both buttons. It expects them to be identical, expects Accept to use `v-btn--variant-tonal`, and expects Accept not to have `bg-primary`.
- The Accept and Decline tests return the promise from `trigger('click')` instead of using `async`/`await`.
