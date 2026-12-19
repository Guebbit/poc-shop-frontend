---
source: src/modules/tax-rules/routes.ts
source_sha256: 6eaddd4dbe33cefc10b969403cbd1bf4c9b94c3b3da72274974b703cece21746
context_sha256: 9b2ca2067aa4b05bf20c4b65d5744d316aac311327f61f32ec84c3f52ace2f8e
generated_at: 2026-12-19T11:50:48.453525+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/routes.ts

## Purpose
Route table for the tax-rules module. It defines two staff pages: the tax rates page and the country rules page. The country rules cover the allowed categories, the stamp and the exemption reasons. Each page lists its entries and adds one. Entries are never edited or removed, so the module has no detail page.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies RouteRecordRaw[]`). The module is mounted under the app's module registry.
  - `tax-rules`, named `TaxRates`: lazy-loads `src/modules/tax-rules/views/TaxRates.vue`. Its title key is `tax-rates-page.page-title`. This is the staff page that the shop-tasks to-do and the bell open (`staffPages.taxRules`).
  - `tax-rules/country`, named `TaxCountryRules`: lazy-loads `src/modules/tax-rules/views/TaxCountryRules.vue`. Its title key is `tax-country-page.page-title`.
- Both routes use the same meta: `access: 'auth'` and `can: ['read', 'TaxRule']`. The `title` is an i18n key.

## Relationships
- `src/modules/tax-rules/module.ts` is the module's other entry point. The route records here are intended for the app's module registry, which mounts them.
- `src/modules/tax-rules/tests/routes.spec.ts` is the spec for this route table.

## Notes
- Paths are relative (no leading `/`), so they resolve under whatever parent the module registry mounts them on.
- The first path, `tax-rules`, is referenced externally as `staffPages.taxRules`. Changing it affects the to-do and bell links.
- Access is gated by the `read` permission on the `TaxRule` subject.
