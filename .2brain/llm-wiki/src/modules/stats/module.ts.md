---
source: src/modules/stats/module.ts
source_sha256: f0b8f6751d8438d17bbcc784847fbb3d19ffb22888a8f40b95f38d08758644e7
context_sha256: 1a05ffcbe71d029843f760488dc20cb2d641c0821c6925c85c4a089a826489da
generated_at: 2026-12-19T11:46:49.342675+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/module.ts

## Purpose
Module manifest for the `stats` domain. It collects the module's routes, navigation entry, response schemas and locale loaders into one default export that the kernel registry consumes. The module is a read-only sales reporting area (dashboard and per-product sales page) for the people who run the shop. It owns no data and computes no figures.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object with these fields:
  - `name: 'stats'`.
  - `loadingKeys: ['stats']`.
  - `routes`: imported from `./routes`.
  - `navigation`: one entry for the route `StatsDashboard`. It uses label `navigation.label-stats`, `plural: 1`, `order: 57`, group `navigation.group-sales`, section `admin` and the `ChartNoAxesCombined` icon from `lucide-vue-next`.
  - `responseSchemas`: a lazy loader that imports `./response-schemas` and returns `statsResponseSchemas`.
  - `locales`: lazy loaders for `en` and `it`, loaded from `./locales/*.json` and passed through the registry's `dictionary` helper.
  - `devBlocks`: development-only documentation block "Sales figures". It points to `docs/modules/stats.md` and has two lines, both linking to `StatsDashboard`. It is `undefined` when `import.meta.env.DEV` is false, so Vite strips the text from production builds.

## Relationships
- **`./routes` (`src/modules/stats/routes.ts`)**: supplies the `routes` array. The navigation entry and dev-block lines refer to its `StatsDashboard` route by name.
- **`src/modules/shop/module.ts`**: a sibling manifest, listed as a graph neighbor. This file does not import it or any other sibling module.
- **`scripts/audit/spec-gaps/SKILL.md`**: listed as a graph neighbor. The file's content shows no direct interaction with it.
- **`@/kernel/registry`**: provides the `AppModule` type that the manifest must satisfy, and the `dictionary` helper for the locale loaders.

## Notes
- The module has no sibling-module dependencies. Links to other modules, such as a product's orders or a payment, are resolved by route name. Per the doc comment, a build without `orders` shows them as plain text.
- Removing the module removes the dashboard and the product sales page. No figure elsewhere changes, because every figure is a single backend read.
- The doc comment classifies it as subdomain `supporting` and points to `docs/modules/stats.md` § "Its neighbourhood" for the context map.
