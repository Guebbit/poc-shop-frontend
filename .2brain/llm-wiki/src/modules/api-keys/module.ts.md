---
source: src/modules/api-keys/module.ts
source_sha256: 6bd66962283b9fc63588797b0a64c73ca6654ef594cc16a329e69ba52a804c01
context_sha256: 5293ffe90646c83a7d6d3d34fa133bfc352e30d2688d71959faa77be853f7786
generated_at: 2026-12-19T11:19:18.588622+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/module.ts

## Purpose
Module manifest for the `api-keys` feature. It registers the module's routes, navigation entry, response schemas and locale loaders with the app's module registry. The feature covers machine-to-machine credential management: minting and revoking `sk_...` keys that a caller uses in place of a session. The module's `generic` subdomain is stated in a comment in the file.

## Key elements
- **Default export** – an object declared `satisfies AppModule`, with these fields:
  - `name`: `'api-keys'`.
  - `loadingKeys`: `['api-keys']`.
  - `routes`: imported from `./routes`.
  - `navigation`: one entry, `ApiKeysList`. It uses the label key `navigation.label-api-keys`, `plural: 2`, `order: 51`, section `admin`, and the `KeyRound` icon from `lucide-vue-next`.
  - `responseSchemas`: a lazy `import('./response-schemas')` that resolves to `apiKeysResponseSchemas`.
  - `locales`: lazy loaders for `en` and `it`, loaded from `./locales/*.json` and passed through `dictionary` from `@/kernel/registry`.
  - `devBlocks`: only set when `import.meta.env.DEV` is true, otherwise `undefined`. It holds one "Programs" block that links to `docs/modules/api-keys.md`. Its lines point at the `ApiKeysList` and `ApiKeyCreate` routes. A final line describes server-side behaviour and is marked `serverOnly: true`.

## Relationships
- `./routes` (`src/modules/api-keys/routes.ts`) provides the route definitions. The module imports them as its default export and passes them through as `routes`. The `ApiKeysList` and `ApiKeyCreate` route names used by the nav entry and dev blocks correspond to these routes.
- `scripts/audit/spec-gaps/SKILL.md` is a graph neighbour. The file content shows no direct interaction with it.

## Notes
- The module has no dependencies on other modules. It uses only the kernel registry.
- Per the file's comments, only `admin` currently holds the `ApiKey` rules. The nav entry and both routes are hidden from everyone else. `meta.can` is checked against the rules the server publishes, not against a role name.
- `devBlocks` is development-only. Vite folds `import.meta.env.DEV` to false in a build, so none of its text reaches production.
- The comments point to `docs/modules/api-keys.md` § "Its neighbourhood" for the context map.
