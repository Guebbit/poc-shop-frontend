---
source: src/modules/shop/index.ts
source_sha256: 228957dafc9721a1869b31f2897347e75ef75f2ff65bd047b190bc1f5aac31b0
context_sha256: 622e5b180440bd3407d734581d4027e35de19d98bfcedaae4e59117429edcbb8
generated_at: 2026-12-14T12:43:36.944799+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/index.ts

## Purpose
Public barrel for the Shop module. It lists everything the module exposes to sibling modules, so siblings import from one entry point instead of reaching into internals or copying logic.

## Key elements
- `export * from './shop'`: re-exports all public exports of `src/modules/shop/shop.ts`.
- `ShopLanding`: the default export of `src/modules/shop/components/ShopLanding.vue`, re-exported under a named export.

## Relationships
- `src/modules/shop/shop.ts`: re-exported in full through `export *`.
- `src/modules/shop/components/ShopLanding.vue`: its default export is republished as the named export `ShopLanding`.

## Notes
- Unused exports are allowed on purpose. An export nobody imports yet costs nothing, and a missing one makes the next author copy the logic.
- Never published through this barrel:
  - views, routes, the manifest, `response-schemas.ts` and locales;
  - `schemas.ts`, unless a sibling imports it. It pulls the generated Zod contract into the entry chunk, which `tests/cross-cutting/entry-chunk-budget.spec.ts` budgets.
- The rule behind this is documented in `docs/understand/strategic-ddd.md` §5.
