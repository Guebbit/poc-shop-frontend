---
source: src/infrastructure/utils/country-codes.ts
source_sha256: 05ab0f8167e7eb8bbe6e56bc6d64333d6895446cb17db29aa52372d5675966af
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:02:11.266226+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/country-codes.ts

## Purpose
Holds the full ISO 3166-1 alpha-2 country code list as a static constant. It is reference data, not logic, so the repo keeps it as a plain constant instead of taking on a dependency. `i18n-iso-countries` was considered and rejected because its last release falls outside the repo's 12-month maintenance window for dependencies.

## Key elements
- `ISO_COUNTRY_CODES: readonly string[]`: every current ISO 3166-1 alpha-2 code, in alphabetical order, from `AD` to `ZW`. It is the file's only export.

## Relationships
The dependency graph lists no neighbors. The file has no imports. Comments in the file mention two things that live elsewhere:
- `CountryCode` in the contract. Every code here matches that type's `^[A-Z]{2}$` shape.
- `countryLabel`. Display names are looked up live from the code by that function, not stored in this file.

## Notes
- The file holds only codes, with no names. Do not add a name mapping here. Names are meant to come from `countryLabel`.
- The array is typed `readonly string[]`, not a union of literal codes. The compiler does not check that a value is a valid code.
- The list must be edited by hand if ISO adds or removes codes.
