---
source: tests/unit/app/analytics-consent-banner.spec.ts
generated_at: 2026-12-19T12:13:40.508331+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/analytics-consent-banner.spec.ts

## Purpose
Vitest unit spec for the `AppAnalyticsConsentBanner` Vue component. It covers the banner's three states: hidden when analytics isn't configured, shown while the guest's consent choice is `unknown` (or the prompt is reopened), and hidden once the guest presses Accept or Decline.

## Key elements
- **`mountBanner()`** mounts the component with a real Pinia and the real Vuetify instance (`@/ui/vuetify`).
- **Mutable mock state**: `grant`/`deny` are `vi.fn()` stubs. `promptOpen` and `consentChoice` are `{ value }` holders that the mocked store reads through getters. `flagEnabled` and `faroConfigured` are plain `let` flags.
- **Module mocks**:
  - `src/infrastructure/analytics-consent.ts` (imported as `@/infrastructure/analytics-consent.ts`) supplies a fake `useAnalyticsConsentStore` and `isAnalyticsConsentEnabled`.
  - `src/infrastructure/observability/config.ts` (imported as `@/infrastructure/observability/config.ts`) supplies `readFaroConfig`, which returns a URL only when `faroConfigured` is true. Its `readUmamiConfig` always returns `undefined`.
  - `vue-i18n`'s `useI18n` is replaced so `t(key)` returns the key itself.
- **`beforeEach`** resets all flags, the choice (`unknown`), `promptOpen` (`true`) and the stubs.
- **Test groups**:
  - **Visibility**:
    - The banner is absent when the flag is off.
    - It is present when the choice is `unknown`.
    - It is present again when reopened after an answer.
    - It is absent once granted or denied with the prompt closed.
  - **Copy**:
    - `analytics-consent.usage` always appears.
    - `analytics-consent.crash-reports` appears only when Faro is configured.
  - **Buttons**:
    - Accept calls `grant()` once and not `deny()`.
    - Decline calls `deny()` once and not `grant()`.
  - **Visual parity**: Accept and Decline have the same `v-btn--variant*` and `bg-*` classes. Both use the `tonal` variant, and Accept does not have `bg-primary`.

## Relationships
No graph neighbors. The spec imports the component under test and `@/ui/vuetify`, and mocks the two infrastructure modules above. It finds elements through `data-test` attributes: `analytics-consent-banner`, `analytics-consent-accept` and `analytics-consent-decline`.

## Notes
- The mocked store exposes `choice` and `promptOpen` as getters, so tests change the state before mounting rather than reacting to it afterwards.
- The test named "renders nothing when neither Umami nor Faro is configured" does this by setting `flagEnabled = false`. It does not touch the Faro or Umami configs.
- The Accept and Decline tests return the promise from `trigger('click')` instead of using `async`/`await`.
- The parity test makes the consent choice non-coercive. Decline must not be visually de-emphasised compared with Accept.
