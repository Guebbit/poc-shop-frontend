---
source: src/ui/composables/use-media-query.ts
source_sha256: 39d25d12b9553cc6bcafdff0efca31569f31ba90246780980ba80a6192d27af1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:26:01.301453+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-media-query.ts

## Purpose
A small Vue composable that exposes a CSS media query as a reactive, read-only boolean ref, for example `useMediaQuery('(hover: hover)')`. It exists so components have one place to ask the browser about input modality (hover, pointer). Vuetify's `matchMedia` use covers only its theme and width breakpoints, and `@vueuse/core` is not a dependency. The module doc points to `docs/understand/design-system.md` for the rationale.

## Key elements
- **`useMediaQuery(query: string): Readonly<Ref<boolean>>`** is the only export.
  - It calls `matchMedia(query)` and seeds a ref with the current `matches`.
  - It listens for the list's `change` event and copies `event.matches` into the ref.
  - It returns `readonly(matches)`, so callers cannot write to it.
  - It removes the listener through `onScopeDispose`.

## Relationships
No graph neighbors. It imports only `onScopeDispose`, `readonly`, `ref` and the `Ref` type from `vue`. It relies on the browser global `matchMedia`.

## Notes
- `onScopeDispose` is called with `true` as its second argument. A caller outside an active effect scope, such as a unit test, gets no warning, and its listener is never removed.
- `matchMedia` is called directly when the composable runs. The code has no guard for environments without `matchMedia`, so a DOM or `matchMedia` stub is needed in tests.
- Each call creates its own `MediaQueryList` and listener. Nothing is shared or cached between calls.
