---
source: src/modules/stats/module.ts
source_sha256: f0b8f6751d8438d17bbcc784847fbb3d19ffb22888a8f40b95f38d08758644e7
context_sha256: 6d7edfaaf889cab6a4bef8841f648dd99c56b34ddb272d29d8775709c06977d6
generated_at: 2026-12-14T12:52:05.541509+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/module.ts

## Purpose
Module manifest for the `stats` domain. It assembles the module's routes, navigation entry, response schemas and locale loaders into one `AppModule` object, which is the default export and is wired into the kernel's registry. The module is a read-only reporting module: a sales dashboard and per-product sales pages. It owns no data and computes no figures that other modules use.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object, with these fields:
  - `name: 'stats'`
  - `routes`: imported from `./routes`.
  - `loadingKeys: ['stats']`
  - `navigation`: one entry, `StatsDashboard`. It has label `navigation.label-stats`, `plural: 1`, `order: 57`, group `navigation.group-sales`, section `admin`, and the `ChartNoAxesCombined` icon from `lucide-vue-next`.
  - `responseSchemas`: a lazy `import('./response-schemas')` that resolves to `statsResponseSchemas`.
  - `locales`: lazy loaders for `en` and `it`. Each dynamically imports a JSON dictionary file from the module's `./locales/` directory (one per language) and passes it through the registry's `dictionary` helper.
  - `devBlocks`: development-only documentation blocks, titled "Sales figures", that point to `docs/modules/stats.md`. Both lines link to the `StatsDashboard` route. It is `undefined` outside dev builds.

## Relationships
- `./routes` (`src/modules/stats/routes.ts`): its default export is used as the manifest's `routes`. The `StatsDashboard` route name used by the navigation entry and the dev block lines is expected to be defined there.
- `@/kernel/registry`: supplies the `AppModule` type that the manifest must satisfy, and the `dictionary` helper used by the locale loaders.
- No sibling modules are imported. Links to other modules (a product's orders, a payment) are resolved by route name, so a build without `orders` shows them as plain text.

## Notes
- `devBlocks` is gated on `import.meta.env.DEV`. Vite folds this to false in a production build, so the dev text is not shipped.
- Deleting the module removes the dashboard and the product sales page. No number elsewhere changes, because none is computed here.
- The subdomain is `supporting`. The context map is in `docs/modules/stats.md` under "Its neighbourhood".
- Response schemas and locales are loaded lazily, so they are not part of the module's initial import.
