---
source: tests/support/stub.ts
source_sha256: 32d7f69f2bb65e0973bf6be6e9fc5ee3b487445dc2d6d5f48cf90acfddaaf0aa
context_sha256: b0e3270c3f11856e19ec769e7065d93e6da8c9a79da52f818becc35e841302c7
generated_at: 2026-12-14T14:31:26.025211+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/stub.ts

## Purpose
Provides a single, named cast helper for hand-built test stubs. A stub rarely satisfies a framework type such as `RouteLocationNormalized` or `AxiosError` structurally, so some cast is unavoidable. This file centralizes it, replacing scattered inline `as unknown as T` casts with one searchable name.

## Key elements
- `asStub<T extends object>(value: unknown): T`: returns `value` cast to `T`. The type parameter is supplied at the call site, e.g. `asStub<AxiosError>(stub)`. It does no runtime work.

## Relationships
- The listed neighbors are test specs under `src/modules/account/tests/`, `addresses/tests/`, `antibot/tests/` and `cart/tests/`. They are the dependency-graph neighbors that use this helper to type their stubs.
- The file comment says the paired backend has an identical seam in its own `tests/support/stub.ts`.

## Notes
- The `no-restricted-syntax` ESLint rule bans the inline double cast (`as unknown as T`) everywhere else, so this helper is the sanctioned route.
- An `eslint-disable-next-line` for `@typescript-eslint/no-unnecessary-type-parameters` is intentional. The type parameter is the call site's declaration of what the stub stands in for.
- The cast is unchecked. Nothing verifies that the stub actually has the shape `T` claims.
