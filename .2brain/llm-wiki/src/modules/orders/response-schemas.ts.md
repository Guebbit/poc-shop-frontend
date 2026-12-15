---
source: src/modules/orders/response-schemas.ts
source_sha256: 4c92e783a8643528b88a9febcea3ebe19737ca15b26cf91c1278f54355bf8417
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T11:55:11.240929+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/response-schemas.ts

## Purpose
Declares the response-envelope schema rows used for contract validation of every REST operation that the generated route table attributes to the backend `orders` or `invoicing` modules. `invoicing` has no frontend module of its own, so its operations (invoice and credit-note downloads) are registered here.

## Key elements
- `ordersResponseSchemas: ResponseSchemaRoute[]` is the file's only export. It is built by calling `routesForModules(schemas, ['orders', 'invoicing'])`.

## Relationships
- Imports `* as schemas` from `@api/schemas`, the schema collection that `routesForModules` receives.
- Imports `routesForModules` and the `ResponseSchemaRoute` type from `@/infrastructure/http/response-schema-map`. That module defines the row shape and the two rules every row obeys, which are documented on `ResponseSchemaRoute`.
- Per the docblock, the orders module manifest registers `ordersResponseSchemas`. Enabling the domain turns its contract validation on, and deleting the folder turns it off.
- The dependency graph lists no neighbors.

## Notes
- The file contains no per-route code. Which operations get a row is decided by the module names `'orders'` and `'invoicing'` passed to `routesForModules`, which match against the generated route table's module attributions.
