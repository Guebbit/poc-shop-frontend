---
source: tests/unit/app/health-banner.spec.ts
source_sha256: aeb900c4483cfbebbb052ace4eba3539ee326ca68a0373db4414c4a61b7ae97d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:14:51.206066+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/health-banner.spec.ts

## Purpose
Unit tests for `AppHealthBanner`, the banner that tells users the API is unreachable. It checks that the banner is hidden while the API answers, shown when the liveness probe reports it down, and hidden again after recovery. It also checks that the `aria-live` region stays mounted throughout.

## Key elements
- **`AppHealthBannerInLayout`**: a wrapper component that renders `<app-health-banner />` inside a `VApp`. Vuetify's `VSystemBar` needs an ancestor `VApp` or `VLayout` for its layout position and throws without one. `VApp` is registered explicitly because `createVuetify()` here registers no components globally.
- **`down`**: a module-level `ref(false)` that stands in for the probe's `down` state. Each test sets it directly.
- **`vi.mock('@guebbit/vue-toolkit')`**: replaces `useLivenessProbe` with a stub returning `{ down, check, stop }`, where `check` and `stop` are `vi.fn()`.
- **`vi.mock('vue-i18n')`**: keeps the real module but overrides `useI18n` so `t(key)` returns the key itself.
- **`mountBanner()`**: mounts the wrapper with the `@/ui/vuetify` plugin.
- **Test cases**:
  - Nothing renders at `[data-test="health-banner"]` when `down` is false.
  - When `down` is true, the banner exists and its text contains `generic.api-unreachable`.
  - After mounting with `down` true and then setting it false, the banner is gone following `$nextTick`.
  - The `[role="status"]` element exists with `aria-live="polite"` even when `down` is false.

## Relationships
No graph neighbors are listed, so this file has no tracked dependency-graph relationships. It is a standalone spec that is not imported by other files.

## Notes
- The probe is mocked on purpose. The suite covers the `down` to banner wiring, not the toolkit's retry loop, which belongs to that package's own tests.
- `down` is shared module state and is not reset between tests. Each test sets it explicitly before mounting.
- Translation keys are asserted instead of translated text, because `t` is an identity function.
- The live region is expected to stay mounted with only its content toggling. The file defers the reasoning to the component's own docblock, which says a region created together with its message is not announced by assistive technology.
