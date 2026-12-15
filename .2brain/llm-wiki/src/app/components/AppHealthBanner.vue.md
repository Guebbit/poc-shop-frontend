---
source: src/app/components/AppHealthBanner.vue
source_sha256: 50c4bd7f66474c6fff38efbd4cd46bb91a2283e239833a6602179c180b6ab7cc
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:49:31.103002+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/components/AppHealthBanner.vue

## Purpose
A thin presentational banner that probes the API's liveness endpoint and shows a warning bar when the API is unreachable. It is deliberately "degraded", not "broken": the app still renders much without a backend (bundled dictionaries, cached pages), so this is not an error page.

## Key elements
- **`useLivenessProbe(() => getHealth())`** (from `@guebbit/vue-toolkit`): runs the health probe and returns the reactive `down` flag.
- **`getHealth`** (from `@api`): the call to `GET /`, passed to the probe.
- **`useI18n` / `t('generic.api-unreachable')`**: provides the localized banner message.
- **Template**:
  - A `div` with `role="status"`, `aria-live="polite"` and `aria-atomic="true"` that is always mounted.
  - A `v-system-bar` (`color="warning"`, `data-test="health-banner"`), rendered only when `down` is true. It contains a decorative `CloudOff` icon (lucide, `aria-hidden`) and the message.

## Relationships
No graph neighbors. The file depends on `vue-i18n`, `lucide-vue-next`, `@guebbit/vue-toolkit` and `@api`, and uses Vuetify's `v-system-bar` in its template.

## Notes
- **Live region stays mounted.** Only its content is toggled with `v-if`. A region created together with its message is not announced, because assistive technology only reports changes inside a region it already knew about.
- **Intentional lint exception.** It imports `getHealth` directly from `@api`, which breaks the "components wire, they don't call the API" rule. The `@typescript-eslint/no-restricted-imports` rule is disabled inline. The file's comment says this is the only caller of `GET /` in the app, and that wrapping it in a separate composable or store would add a file for a single line.
- **Test hook.** Tests can target the banner with `data-test="health-banner"`.
