---
source: src/modules/returns/tests/return-fixtures.ts
source_sha256: 5210af95827dbac6929c150620eece78cbd14254aceb8910d93cf8b9c28cf920
context_sha256: 8f0e17a77eb12489f959cf593296391cba38368f4502089b59bfacc6eee5e737
generated_at: 2026-12-14T12:37:49.847438+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/tests/return-fixtures.ts

## Purpose
Typed test-data factories for the returns module's unit tests. They build a full return and a returns-list row with sensible defaults. Each test overrides only the fields it cares about. The file's header says the factories are checked against the generated response schema, as the factories in `tests/support/unit/fixtures.ts` are.

## Key elements
- **`aReturn(overrides?)`**: returns a `Return` as `GET /returns/{id}` would answer it. The default is an approved, single-line (one `Shirt`, quantity 1, unit price `30.00`) EUR withdrawal return opened by the buyer. It has consumer-paid return postage and no policy exceptions. Every flag in `actions` (`approve`, `decline`, `receive`, `recordProof`, `close`, `cancel`) is `false`. The result is built through `contractBody<Return>(GetReturnByIdResponse, …)`, so it must parse against the generated schema.
- **`aReturnListItem(overrides?)`**: returns a `ReturnListItem` for one row of `GET /returns`. It has the table fields only (no note, no lines), the same default ids, status and reason, and the same all-`false` `actions`. It is a plain object literal and is not validated against a schema.

## Relationships
- Imports `contractBody` from `tests/support/unit/orval-fixture-schema.ts`. That helper validates the `aReturn` body against `GetReturnByIdResponse` from `@api/schemas`.
- Imports the `Return` and `ReturnListItem` types from `@types`.
- Used by the sibling specs in `src/modules/returns/tests/`: `cancel-remainder-dialog`, `record-withdrawal-dialog`, `return-request-form`, `return-staff-actions`, `return-target-history`, `return-target`, `returns-list-view`, `store` and `withdrawal-panel`.

## Notes
- Overrides are a shallow spread (`...overrides`). Passing `actions` or `lines` replaces the whole object or array, not individual keys or entries.
- Only `aReturn` is checked against the schema. `aReturnListItem` is not, so it could drift from the API without failing.
- Both factories use the same default dates (`2026-09-01T10:00:00.000Z`) and ids (`r1`, `o1`), so specs that need distinct records must override these.
- To enable an action, override `actions` with every flag set, since the spread replaces the whole object.
