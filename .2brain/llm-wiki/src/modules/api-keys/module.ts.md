---
source: src/modules/api-keys/module.ts
source_sha256: 6bd66962283b9fc63588797b0a64c73ca6654ef594cc16a329e69ba52a804c01
context_sha256: 05ae96fc1c7f192e1f716d955bce836c81625352afe2a6f9bf6ed70ad2207e46
generated_at: 2026-12-14T10:43:38.002866+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/module.ts

## Purpose
Module manifest for the `api-keys` feature. It registers the module's routes, navigation entry, response schemas, locale loaders and dev-only help blocks with the app's module registry. The module covers machine-to-machine credential management: minting and revoking `sk_...` keys that a caller uses in place of a session.

## Key elements
- **Default export** – an object that `satisfies AppModule` (type imported from `@/kernel/registry`):
  - `name: 'api-keys'`.
  - `routes` – imported from `./routes`.
  - `navigation` – one entry: route `ApiKeysList`, label `navigation.label-api-keys`, `plural: 2`, `order: 51`, `section: 'admin'`, icon `KeyRound` (from `lucide-vue-next`).
  - `loadingKeys: ['api-keys']`.
  - `responseSchemas` – lazy `import('./response-schemas')`, resolving to `apiKeysResponseSchemas`.
  - `locales` – lazy loaders for `en` and `it` (`./locales/*.json`), each wrapped with `dictionary` from `@/kernel/registry`.
  - `devBlocks` – a "Programs" block that links `docs/modules/api-keys.md` and lists the screens and behaviours. Entries are tied to routes `ApiKeysList` and `ApiKeyCreate`. The last entry is marked `serverOnly`.

## Relationships
- `./routes` (`src/modules/api-keys/routes.ts`) – supplies the `routes` array. The route names `ApiKeysList` and `ApiKeyCreate` used by the nav entry and dev blocks refer to routes defined there.

## Notes
- `devBlocks` is only populated when `import.meta.env.DEV` is true. Vite folds that to false in a build, so the text doesn't reach production.
- Visibility is permission-driven. Per the file's doc comment, only `admin` currently holds the `ApiKey` rules, so the nav entry and both routes disappear for everyone else. `meta.can` is checked against the server's published rules, not a role name.
- The module declares no dependencies and is classed as subdomain `generic`.
- The doc comment points to `docs/modules/api-keys.md` § "Its neighbourhood" for the context map.
- The response schemas and locales are code-split via dynamic imports.
