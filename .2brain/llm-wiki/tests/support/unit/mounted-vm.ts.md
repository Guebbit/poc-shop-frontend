---
source: tests/support/unit/mounted-vm.ts
source_sha256: 9da5394a047bc11bb42fec362ee038134ba804c0d808892d39d1600474d06a84
context_sha256: 8c6780911f35348e9cdfec64be314c2dab42a2b8abac172e555e4790e0aff03c
generated_at: 2026-12-14T14:34:09.002078+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/mounted-vm.ts

## Purpose
Two small test helpers that wrap `wrapper.vm` from `@vue/test-utils`. The cast to `ComponentPublicInstance` is done once here, because TypeScript-ESLint cannot fully resolve a `.vue` SFC's instance type in a `VueWrapper`. Calling `wrapper.vm.$nextTick()` or `.vm.$emit(...)` directly at each call site would therefore be flagged as unsafe. The file follows the same reasoning as `asStub<T>()`.

## Key elements
- `HasVm` (internal interface): the minimal wrapper shape, `{ vm: unknown }`. It accepts whatever `mount()` or `findComponent()` returns.
- `nextRenderTick(wrapper)`: returns the promise from `wrapper.vm.$nextTick()`, so a test can wait for the next DOM update.
- `emitOn(wrapper, event, ...arguments_)`: calls `$emit(event, ...arguments_)` directly on the instance. It is meant for a child component's emit that a parent handler listens to, when simulating the real DOM interaction isn't the point of the test.

## Relationships
The neighbors listed are spec files and one mount helper, all under `src/modules/*/tests/`. These are in the account, addresses, cart, delivery, inventory and locales modules. They are consumers of these helpers, using them to await renders and to emit events on mounted or found components. The helpers import only the `ComponentPublicInstance` type from `vue`.

## Notes
- `emitOn` bypasses the DOM. Use it only when the emit itself is the thing under test, not the user interaction that would trigger it.
- `event` is a plain `string`, so it is not type-checked against the component's declared emits.
