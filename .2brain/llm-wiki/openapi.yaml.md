---
source: openapi.yaml
source_sha256: f1a71e9b561eda09465c31bdc33cfe6c434fdf1b0d63bbd50061b22d63e571fc
context_sha256: e4378e01a16831c99b1d827678e25cb3f5070b43b03154cbb0e1fb0fe4794306
generated_at: 2026-12-19T10:44:44.990282+00:00
model: claude-code:claude-sonnet-5-5
---

# openapi.yaml

## Purpose
The bundled OpenAPI 3.1.0 contract for the "Boilerplate API" (version 0.1.0, AGPL-3.0-or-later). It is a generated artifact built for codegen: client and server stubs, DTOs and SDKs across projects and languages. The header says it is produced by `npm run contracts:bundle` and must not be edited by hand. Its sources are a root contract file and the per-module `src/modules/*/openapi.yaml` files.

## Key elements
- **`info.description`** is the cross-cutting contract that applies to every operation and is deliberately not repeated per operation:
  - **Language:** `Accept-Language` picks one language per request from the languages enabled in `GET /locales`. That language affects user-facing copy (translated entity fields, `errors[].message`) and never the response shape, the status code or `errors[].code`. `Content-Language` and `Vary: Accept-Language` report the pick. Config and locale reads are language-neutral and set neither header. Staff with `display:Locale` can read draft languages, and those answers are `private, no-store`.
  - **Successes:** a 2xx answers the resource itself with no wrapper. Lists are objects (`{ items, meta }` with `PaginationMeta`, or a named key). An empty answer is `204`. A create is `201` with a `Location` header.
  - **Errors:** every 4xx and 5xx from the application is RFC 9457 `application/problem+json`. It carries `type: about:blank`, `title`, `status`, `detail`, `instance` (`urn:uuid:<request id>`) and an `errors` extension whose `code` is the machine key. This also covers unmatched paths (404) and wrong methods (405 with `Allow`). The HTTP server layer may answer some statuses itself with no body (400, 431, 408, 413).
- **`servers`**: `http://localhost:3000` (Local) and `https://api.example.com` (Production).
- **`tags`**: each tag has an `x-family` grouping.
  - Core: Auth, Account, Antibot, ApiKeys, Audit, Locales, Notes, Notifications, Observability, Tasks, Users, Webhooks.
  - Buying: Cart, Invoicing, Orders, Payments.
  - Catalogue: Inventory, Products, Sitemap, StockAlerts, Wishlist.
  - After the sale: Delivery, Returns.
  - Running the shop: Shop, Stats.
  - Shop: TaxRule.
  - System has no family.
- **System paths** (visible in this excerpt):
  - `GET /` (`getHealth`): public ping, returns `HealthPing`.
  - `GET /config` (`getConfig`): public boot configuration, returns `Config`. It is cached with `public, max-age=60` and can return 304.
  - `GET /livez` (`getLivez`): liveness check with an empty body and no I/O.
  - These are all `security: []`. Their responses reuse shared header components (`RequestId`, `CacheControl`, `ContentLanguage`, `Vary`, `RateLimit-Policy`, `RateLimit`, `EntityTag`) and shared responses (`TooManyRequests`, `InternalError`, `ServiceUnavailable`, `NotModified`).

## Relationships
- **CLAUDE.md** and **README.md** are its documentation neighbors.
- It is assembled from a root contract and per-module `openapi.yaml` files, so changes belong in those sources.

## Notes
- Do not edit it directly. Edit the sources and re-run `npm run contracts:bundle`.
- The file is very large (over 1.2M characters).
- `Accept-Language` and `Content-Language` are described only in the top-level description, so generated clients should set the header once in an interceptor.
- `/livez` is liveness only. `/readyz` is readiness. A failing dependency should never fail liveness.
