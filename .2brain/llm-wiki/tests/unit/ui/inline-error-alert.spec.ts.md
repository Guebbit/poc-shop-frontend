---
source: tests/unit/ui/inline-error-alert.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:09:37.560355+00:00
=======
generated_at: 2026-12-19T06:47:22.259000+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/inline-error-alert.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the `InlineErrorAlert.vue` molecule. The file's header comment says the component has one boundary worth testing on its own, whether `message` is set. The other behavior is prop pass-through, tested together. That includes the `role="alert"` that the comment gives as the reason the component exists instead of a bare `v-alert` at each call site.

## Key elements
- `mountAlert(props)`: helper that mounts `InlineErrorAlert` with the Vuetify plugin and optional props.
- **"the render boundary"** suite:
  - Nothing with `role=alert` renders when `message` is unset.
  - An alert renders and shows the text once `message` is given.
- **"the pass-through props"** suite:
  - The default tone is error: the `.v-alert` has class `text-error`.
  - `type: 'warning'` gives class `text-warning`. The test describes this as the tone for an expected absence.
  - A `data-test` attribute passed via `attrs` falls through to the rendered alert, so `[data-test=save-error]` is found.

## Relationships
- The file has no graph neighbors, so no dependency-graph links are documented here.
- It imports `@/ui/molecules/InlineErrorAlert.vue` (the component under test) and `@/ui/vuetify` (the Vuetify plugin instance, installed globally so Vuetify classes render). Neither is listed as a graph neighbor.
- It uses `vitest` as the test runner and `@vue/test-utils` for `mount`.

## Notes
- The tests assert on rendered DOM selectors (`[role=alert]`, `.v-alert`, `text-error`, `text-warning`). They depend on Vuetify's class naming.
- The `data-test` test calls `mount` directly instead of `mountAlert`, because `mountAlert` has no way to pass `attrs`.
>>>>>>> core
