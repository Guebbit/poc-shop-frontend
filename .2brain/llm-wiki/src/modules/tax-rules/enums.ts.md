---
source: src/modules/tax-rules/enums.ts
source_sha256: 9ce9c5a3f2a070efe239784b10a3706ddde1eda313da26f4341ea688daca5663
context_sha256: ff5c8cbc112d2d3459c2181aa3b5007b72e58fdf4a030e7b0f5d4c2c9a18ee41
generated_at: 2026-12-19T11:50:23.165681+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/enums.ts

## Purpose
Re-exports the runtime enum constants from the generated API (`@api`) for use by the tax-rules module's templates. A `.vue` file may not import `@api` directly, so this file acts as the module-local bridge for the enums the templates branch on.

## Key elements
- `RatedTaxClass`: re-exported from `@api`. The classes a tax rate can be set for.
- `VatCategory`: re-exported from `@api`. The VAT categories a country allows.

## Relationships
- `src/modules/tax-rules/components/CountrySettingForm.vue` and `src/modules/tax-rules/components/TaxRateForm.vue` are neighbors in the dependency graph. As `.vue` files they cannot import `@api` themselves, so they are the consumers this file exists for. The file content doesn't show which enum each one uses.
- `src/modules/tax-rules/index.ts` is also a graph neighbor. The file content doesn't show how the two relate.

## Notes
- This file only re-exports and has no logic of its own. Any change to the enum values comes from the generated API.
