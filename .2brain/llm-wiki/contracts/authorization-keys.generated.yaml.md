---
source: contracts/authorization-keys.generated.yaml
<<<<<<< HEAD
source_sha256: 7241e4ac8bc186172c73a86619ca1134d677e77b847a63c2848c7019b25f16e4
context_sha256: b1d265f7a7cf5a208ec5d12ecc55c3cfa39abb72a33e00590b29ecb946ef821d
generated_at: 2026-12-14T09:21:23.544250+00:00
=======
source_sha256: da08a58e3c57efc5a9e692363a3f838825afffea4a2523ba60f3a6ae3b3508b1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T05:55:50.217059+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# contracts/authorization-keys.generated.yaml

## Purpose
<<<<<<< HEAD

The single generated bundle of every permission rule and permission set in the application. `npm run regenerate` splices it from one fragment per owning module (`src/modules/<name>/authorization.yaml`) plus a root residual for app-level `core` rules. `--check` (wired into `complete`) fails the build if the bundle drifts from those fragments. It is committed byte-identical in the Node and Laravel backend boilerplates, and is excluded from both repos' formatters so the two cannot silently fork it.

## Key elements

- **Model:** three layers. A *rule* is one `action` on one `subject`, optionally narrowed by `conditions`, with id `<action>:<subject>`. A *permission set* is a named bundle of rules per module. A *role* is a list of sets, with no level, rank or wildcard. Roles are data (created at runtime, with sets listed by roles in a separate roles file). Rules are code and cannot be invented by a deployment.
- `version`: schema version (`1`).
- `actions`: the action vocabulary:
  - CRUD verbs `read`, `create`, `update`, `delete`.
  - Added verbs `ban`, `assign`, `display`, `admin`, `checkout`, `override`, `export`, `sweep`, `start`, `receive`. Each has a comment giving why CRUD can't say it.
  - `manage` and `write` are deliberately absent.
  - Modules add their own `actions:`, joined at a marker.
- `implies`: `display` also answers `read`, and `admin` also answers `update` and `delete`. This lets one query serve both own-rows and staff access.
- `scopes`: `tenant` and `platform`. A caller resolves to exactly one.
- `stepUp`: re-authentication windows in seconds (`critical: 300`, `sensitive: 900`). A rule may carry `stepUp: critical | sensitive`, which `requirePermission` enforces.
- `credential`: a rule may set `credential: false` to mark it as not mintable onto an API key.
- `conditions`: a rule's ABAC filter fragment, e.g. `active: true`, `deletedAt: null`, `userId: $caller.id`. `$caller.<field>` is the only placeholder grammar.
- `rules`: the list of rules, each with `action`, `subject`, `module`, `scope`, `description` and optional `conditions`. It is grouped by module, starting with `products` (read, display, create, update, delete) and then `cart`.

## Relationships

- `docs/modules/api-keys.md`: documents API-key minting. This file's `credential: false` flag, the rule that `stepUp` rules are never mintable, and the rule that platform rules are never mintable all govern which rules a key can carry.
- `docs/modules/account.md`: documents the `account` module. This file says `account` declares no rules because its rows are only ever the caller's own. It may still declare a rule about the account itself, such as whether an address has been proven.

## Notes

- Do not edit by hand. Change the owning module's per-module fragment and re-run `npm run regenerate`.
- Core invariant: a tenant rule can never be satisfied by a platform-scope caller, and a platform rule can never be satisfied by a tenant-scope caller. This is why `scope` is a field and not a naming convention.
- Names never contain `self` or `any`. "Own rows" is a condition on a rule. Staff versus own-rows is distinguished by the action (`display`/`admin` versus `read`/`update`/`delete`).
- Tenancy is never written in conditions. The resolver injects `tenantId: $caller.tenantId` into every tenant-scope rule.
- `deletedAt: null` appears only on narrow reads, so staff can still see and restore soft-deleted rows. A rule naming a column the table lacks makes the query throw.
- Field names in conditions are the model's own. Each backend maps them onto its own columns (e.g. `userId` to `user_id`).
- `npm run gen:api` derives the permission vocabulary code (and the frontend copy) from the action list, and `npm run regenerate` writes a generated step-up module from `stepUp`.
- Guards ask only `(action, subject)`. No rule or set name appears in a route.
=======
The single, generated catalogue of every permission rule and permission set in the app. `npm run regenerate` splices it from per-module fragments (`src/modules/<name>/authorization.yaml`) plus a root residual for app-level `core` rules. It is committed byte-identical in `boilerplate-node-backend` and `boilerplate-php-laravel-backend`, so both backends share one authorization vocabulary. Role assignment validates against this file rather than free-form strings.

## Key elements
- `version`: schema version (`1`).
- `actions`: the action vocabulary: `read`, `create`, `update`, `delete`, `ban`, `assign`, `display`, `admin`. `manage` and `write` are deliberately absent, and there are no wildcards. Each module's own `actions:` is joined in at a marker.
- `implies`: maps staff actions to the plain actions they also answer. `display` implies `read`. `admin` implies `update` and `delete`.
- `scopes`: `tenant` and `platform`. A caller resolves to exactly one.
- `stepUp`: re-authentication windows in seconds, `critical: 300` and `sensitive: 900`. A rule can carry `stepUp: critical | sensitive`.
- `rules`: the rule list. Each entry has `action`, `subject`, `module`, `scope`, `description` and optional `conditions`. The id is `<action>:<subject>` and is unique. Visible rules cover `Locale` (module `locales`), `Translation` (module `core`) and the start of `User` (module `users`).
- Optional rule fields documented in comments: `conditions`, `stepUp` and `credential: false`.
- Permission sets (e.g. `NoteDisplay`) are described as bundles of rules per module.

## Relationships
No graph neighbors are listed, so no dependency-graph interactions are recorded for this file. Its own comments mention other artefacts (per-module fragments, a roles file, generated TypeScript outputs, formatter exclusions), but these are not graph neighbors.

## Notes
- Do not edit by hand. Introduce verbs, rules and sets in the owning module fragment. `--check`, wired into `complete`, fails the build if the bundle drifts.
- Roles are data and permissions are code. Roles can be created at runtime, but rules cannot.
- Core invariant: a tenant rule is never satisfied by a platform-scope caller, and a platform rule is never satisfied by a tenant-scope caller.
- Names never contain `self` or `any`. "Own rows" is a condition such as `userId: $caller.id`. Staff doors use `display` and `admin`, and `read`, `update` and `delete` mean the caller's own rows.
- Conditions use only the `$caller.<field>` placeholder, with no expression language. Field names are the model's, and each backend maps them to its own columns.
- Tenant-scope rules get `tenantId: $caller.tenantId` injected by the resolver, so it is never written in the file.
- `deletedAt: null` appears on narrow reads only, so staff can still see and restore soft-deleted rows.
- Rules with a `stepUp` tier, and platform rules, cannot be minted into API keys. `credential: false` also blocks minting.
- Modules whose rows are only the caller's own things (e.g. `account`) have no rules.
- `Translation` is a separate subject from `Locale` and from the translated entity. It is owned by `core` so it survives removal of `locales`.
>>>>>>> core
