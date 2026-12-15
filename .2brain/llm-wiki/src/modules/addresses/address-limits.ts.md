---
source: src/modules/addresses/address-limits.ts
source_sha256: dcef6949dc3f0c3a95bf9eaa38f1a5b60e7591c3973f2a6d33578242591a6b5d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:37:46.612579+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/address-limits.ts

## Purpose
Exposes the API's maximum-length limits for address fields under one neutral constant. Views that validate an address (`.vue` files, which cannot import `@api` directly) import it from here, so they use the same limits the API enforces.

## Key elements
- `ADDRESS_MAX` (exported, `as const`): an object mapping each address field to its maximum length, as the API enforces it (`CreateAddressRequest.maxLength`):
  - `label`
  - `fullName`
  - `street`
  - `city`
  - `zip`
  - `phone`

  Each value is the matching `createAddressBody*Max` constant imported from `@api/schemas`.

## Relationships
- Imports the six `createAddressBody{Label,FullName,Street,City,Zip,Phone}Max` constants from `@api/schemas`. The file itself defines no limits.
- No graph neighbors are listed. The file's doc comment says the consumers are address-validating views.

## Notes
- The limits are not defined here. To change one, change the API contract that `@api/schemas` is generated from or defined by, not this file.
- The object is `as const`, so it is read-only and its values keep their literal types.
