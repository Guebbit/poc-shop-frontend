---
source: contracts/authorization-keys.generated.yaml
source_sha256: cd0f9b577b14b6842289c20d97f7b902f0bc0954bc84e67ca6243c06d0b7fa78
context_sha256: b1d265f7a7cf5a208ec5d12ecc55c3cfa39abb72a33e00590b29ecb946ef821d
generated_at: 2026-12-19T10:42:07.120806+00:00
model: claude-code:claude-sonnet-5-5
---

# contracts/authorization-keys.generated.yaml

## Purpose
The generated bundle of every permission rule and permission set in the application. `npm run regenerate` splices it from one fragment per owning module (`src/modules/<name>/authorization.yaml`) plus a root residual for app-level `core` rules. It is committed with identical bytes in `boilerplate-node-backend` and `boilerplate-php-laravel-backend`. Permissions are code and roles are data: a deployment may create roles at runtime but can never invent a rule, and role assignment validates against this file.

## Key elements
- **`version: 1`**: schema version.
- **`actions`**: the action vocabulary. It holds CASL's CRUD verbs minus `manage` and `write`, plus `ban`, `assign`, `display`, `admin`, `checkout`, `override`, `export`, `sweep`, `start` and `receive`. Each added verb has a comment explaining why CRUD can't express it. Each module's own `actions:` is joined in at a marker.
- **`implies`**: `display` also answers `read`, and `admin` also answers `update` and `delete`. This lets one query serve both the staff rule and the own-rows rule.
- **`scopes`**: `tenant` and `platform`. A caller resolves to exactly one. A tenant rule can never be satisfied by a platform-scope caller, nor a platform rule by a tenant-scope caller.
- **`stepUp`**: re-authentication windows in seconds, `critical: 300` and `sensitive: 900`. A rule may carry `stepUp: critical | sensitive`, and `requirePermission` enforces it. Per the comments, `npm run regenerate` writes a generated step-up TypeScript file in the kernel from this block.
- **`credential: false`** (a rule-level field, documented in comments): the rule cannot be minted into an API key.
- **`conditions`** (a rule-level field): an ABAC filter fragment, such as `active: true`, `deletedAt: null` or `userId: $caller.id`. `$caller.<field>` is the only placeholder grammar.
- **`rules`**: the list of rules, each with `action`, `subject`, `module`, `scope`, `description` and optional `conditions`. A rule's id is `<action>:<subject>` and must be unique. The visible entries are the `products` rules: `read` (active, undeleted only), `display`, `create`, `update` and `delete`. A `cart` section follows, which is cut off in the visible content.

## Relationships
- `docs/modules/api-keys.md`: the `credential: false` rule field and the "never mintable" cases (rules with a `stepUp` tier, and platform rules) govern which rules an API key can be minted with.
- `docs/modules/account.md`: the file's comments say `account` has no rules of its own because its rows are only ever the caller's own things. It may still declare a rule about the account itself, such as whether an address has been proven.
- Per its header comments, the sets are listed by roles in a separate roles file, and `npm run gen:api` derives a generated permission-vocabulary file (and the frontend's copy) from it.

## Notes
- Do not edit it by hand. Introduce a verb, rule or set in the owning module's fragment. `--check`, wired into `complete`, fails the build if the bundle drifts from the fragments.
- Formatters are excluded via the prettier ignore file and the dprint configuration, because two formatters over one shared artefact would fork it silently.
- There is no wildcard or `manage` action, and no `self`/`any` in rule names. "Own rows" is expressed as a condition, and staff doors use `display` and `admin`.
- Tenancy is never written in a rule. The resolver injects `tenantId: $caller.tenantId` into every tenant-scope rule.
- `deletedAt: null` appears only on narrow reads, so staff can still see and restore soft-deleted rows.
- Condition field names are the model's own. Each backend maps them onto its own column names, such as `userId` to `user_id`.
