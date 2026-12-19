---
source: src/modules/tax-rules/module.ts
source_sha256: 5a643dc87fdfd01a038d98fc41ce282734b4b6745b798e54a9bfcdf052433773
context_sha256: 870aa01beee04df10c3443d90b6acc5ce920c9527e546127600cb40e9890f614
generated_at: 2026-12-19T11:50:32.390124+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/module.ts

## Purpose
Module manifest for the `tax-rules` domain (shop VAT rules: dated add-only rates, per-country allowed categories and stamp, exemption reasons). It declares the module's routes, nav entries, response schemas and locale loaders so the kernel registry can wire them in. The doc comment classifies it as a `supporting` subdomain with no dependencies on other modules.

## Key elements
- **Default export** – an object typed with `satisfies AppModule` (from `@/kernel/registry`), with these fields:
  - `name: 'tax-rules'`
  - `routes` – imported from `./routes`.
  - `loadingKeys: ['tax-rules']`
  - `navigation` – two entries in the `admin` section, each with a lucide icon:
    - `TaxRates` (label `navigation.label-tax-rates`, order 65, `Percent` icon, plural 2)
    - `TaxCountryRules` (label `navigation.label-tax-country-rules`, order 66, `Landmark` icon, plural 1)
  - `responseSchemas` – lazy `import('./response-schemas')`, resolving to `taxRulesResponseSchemas`.
  - `locales` – lazy-loaded `en` and `it` JSON dictionaries from `./locales/`, passed through `dictionary` from the kernel registry.
  - `devBlocks` – a "VAT rules" documentation block (`docs/modules/tax-rules.md`) with lines pointing to the `TaxRates` and `TaxCountryRules` routes. A third line is marked `serverOnly`: a product whose class has no rate cannot be sold, and shop staff get a to-do.

## Relationships
- `./routes` (`src/modules/tax-rules/routes.ts`) supplies the `routes` array. The `name` values in `navigation` and `devBlocks` (`TaxRates`, `TaxCountryRules`) refer to the two routes defined there.
- Registers with the kernel through `@/kernel/registry` (`AppModule`, `dictionary`).

## Notes
- Per the doc comment, `meta.can` gates both routes on `read:TaxRule`. The server's published rules grant this to the administrator only. The module names no role itself.
- `devBlocks` is only populated when `import.meta.env.DEV` is true. Vite folds that to false in a build, so the text isn't in production bundles. Outside development the value is `undefined`.
- `response-schemas` and the locale files load on demand through dynamic imports.
