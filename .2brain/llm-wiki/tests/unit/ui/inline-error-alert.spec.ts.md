---
source: tests/unit/ui/inline-error-alert.spec.ts
source_sha256: f5df195e656c1edef2cca249160cbd46f5d80fcaa8764b150d4e34ccf66cc7c6
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:32:46.334236+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/inline-error-alert.spec.ts

## Purpose
Vitest unit tests for the `InlineErrorAlert.vue` molecule. The file's header comment says the component has one boundary worth testing on its own, whether `message` is set. The rest is prop pass-through (alert type, text, `role="alert"`), which the tests cover together.

## Key elements
- `mountAlert(props)`: helper that mounts `InlineErrorAlert` with the given props and the `vuetify` plugin installed globally.
- **"the render boundary" tests**:
  - With no `message`, no `[role=alert]` element exists.
  - With a `message`, `[role=alert]` exists and the wrapper text contains the message.
- **"the pass-through props" tests**:
  - By default, `.v-alert` has the `text-error` class.
  - With `type: 'warning'`, `.v-alert` has `text-warning`. The test describes this as the tone for an expected absence.
  - A `data-test` attribute passed via `attrs` reaches the rendered alert, so `[data-test=save-error]` is found.

## Relationships
- The dependency graph lists no neighbors for this file.
- It imports `InlineErrorAlert` (the component under test) and `vuetify`, which is installed as a plugin so Vuetify's `v-alert` renders. It also uses `mount` from `@vue/test-utils` and `describe`/`it`/`expect` from `vitest`.

## Notes
- The `data-test` test calls `mount` directly instead of `mountAlert`, because the helper doesn't accept `attrs`.
- Assertions rely on the `role="alert"` attribute and Vuetify's `.v-alert` and `text-*` classes. A Vuetify change to those classes could break the tests.
