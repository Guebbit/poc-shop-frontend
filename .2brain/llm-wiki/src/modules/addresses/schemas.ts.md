---
source: src/modules/addresses/schemas.ts
source_sha256: 2c73af071b273aa940ac82eec5cc583b893d3cf6da9aa69f3b03ca49271f2ba8
context_sha256: d56b1768c5f2644c16bfd020e11dd0ec96a361b36cf2d78e73eb1180508d6469
generated_at: 2026-12-14T10:39:15.156333+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/schemas.ts

## Purpose
Defines the Zod validation schema for the address-book entry form. Error messages are i18n thunks resolved at parse time via `translate`. All length bounds come from generated contract constants in `@api/schemas`, so a contract change reaches the form through `npm run gen:api` alone, with no restated numbers.

## Key elements
- `addressSchema` (exported): a `z.object` for `CreateAddressRequest` with these fields:
  - `label`: optional, max length only.
  - `fullName`, `street`, `city`, `zip`: required (min 1) with a contract max.
  - `country`: required (min 1) with no max. It comes from an ISO 3166-1 select, so presence is the only rule a visitor can break.
  - `phone`: optional, max length only.
- `addressText(max)` (internal): `z.string().max(max)`. The error message is `addresses.too-long` with `{ max }`. Empty strings pass, so presence is left to the caller.
- `requiredAddressText(max, requiredKey)` (internal): `addressText(max).min(1)`, with the missing-field message taken from `requiredKey`.

## Relationships
- `src/modules/addresses/components/AddressFormDialog.vue` is the form dialog that uses this schema for the address form.
- `src/modules/addresses/tests/schemas.spec.ts` is the spec that tests it.
- Imports the `createAddressBody*Max` constants (label, fullName, street, city, zip, phone) from `@api/schemas`, and `translate` from `@/i18n`.

## Notes
- Add and replace operations share the same contract bounds, so the add operation's constants cover both.
- "Optional" here means an empty string is accepted. The fields are plain `z.string()`, not `.optional()`.
- Messages use `error: () => translate(...)`, so they are evaluated lazily per parse and follow the current locale.
- The translation keys `addresses.too-long` and `addresses.required-*` must exist in the i18n catalogs.
