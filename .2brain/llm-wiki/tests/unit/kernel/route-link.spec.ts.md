---
source: tests/unit/kernel/route-link.spec.ts
source_sha256: 9aaad82ac454a15e219a71bde9425e8366fa76a030736f28e88ab8e833d03122
context_sha256: 3d0d447f0f51a40ca441e3c78ab9505e1d50054ff882c8e4a49d7f872b93a0ea
generated_at: 2026-12-14T14:54:32.676405+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/route-link.spec.ts

## Purpose
Unit tests for `linkIfRouted` and `localizedLinkIfRouted` from `@/kernel/route-link`. These helpers build named router locations only when the route exists in the current build, and are the general form of `signInLocation`'s own guard for route names that have no `dependsOn` coupling.

## Key elements
- `routerWith(names)` — local stub router exposing only `hasRoute(name)`, which is true for the given names.
- `describe('linkIfRouted')` covers four cases:
  - Returns `undefined` when the route is not present.
  - Returns `{ name, params }` when the route resolves.
  - Omits `params` entirely when none are passed.
  - Supports `query` alone or alongside `params`, using `AuditLog` with `{ target: 'o1' }` as the example.
- `describe('localizedLinkIfRouted')` covers two cases:
  - Returns `undefined` when the route is absent.
  - Returns `{ name, params: { locale: <string> } }` when the route resolves, i.e. the location sits under the current locale.

## Relationships
- Imports and tests `linkIfRouted` and `localizedLinkIfRouted` from `@/kernel/route-link`.
- The neighbor `src/modules/shop-tasks/tests/notices.spec.ts` is related through the dependency graph. This file doesn't import it or show any interaction with it.

## Notes
- The locale test asserts only that `params.locale` is a string (`expect.any(String)`), not a specific locale value.
- Only `hasRoute` is stubbed, so the tests show that the helpers depend only on that router method.
