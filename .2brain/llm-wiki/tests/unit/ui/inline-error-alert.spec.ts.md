---
source: tests/unit/ui/inline-error-alert.spec.ts
generated_at: 2026-12-14T15:09:37.560355+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/inline-error-alert.spec.ts

## Purpose
Vitest unit spec for the `InlineErrorAlert` Vue component. It tests the component's one real boundary, whether `message` is set. It also checks that the other props and attributes pass straight through to the rendered alert.

## Key elements
- `mountAlert(props)`: helper that mounts `InlineErrorAlert` with the given props and the `vuetify` plugin installed globally.
- `describe('InlineErrorAlert — the render boundary')`:
  - With no `message`, no `[role=alert]` element is rendered.
  - With a `message`, `[role=alert]` exists and the message text is shown.
- `describe('InlineErrorAlert — the pass-through props')`:
  - The default tone is error: `.v-alert` has the class `text-error`.
  - `type: 'warning'` gives the class `text-warning`.
  - A `data-test` attribute passed via `attrs` falls through to the rendered alert. This test mounts the component directly, because the helper only accepts props.

## Relationships
- Imports `InlineErrorAlert` (`@/ui/molecules/InlineErrorAlert.vue`), the component under test.
- Imports `vuetify` from `@/ui/vuetify` and installs it as a plugin so the Vuetify `v-alert` renders.
- Uses `mount` from `@vue/test-utils` and `describe`/`it`/`expect` from `vitest`.
- The dependency graph lists no neighbors for this spec.

## Notes
- The header comment explains the test scope. Only the "is `message` set" boundary gets a dedicated test. The type, the text and `role="alert"` are plain prop pass-through and are covered together.
- Tests assert on `[role=alert]`, `.v-alert` and the `text-error`/`text-warning` classes. They are therefore coupled to how Vuetify renders `v-alert`.
