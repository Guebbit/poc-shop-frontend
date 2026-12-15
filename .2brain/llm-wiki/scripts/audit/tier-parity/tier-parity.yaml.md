---
source: scripts/audit/tier-parity/tier-parity.yaml
source_sha256: d677a9ca11fcbc7d0086b7c92c0e24ae1b07ad9e49219a8414729821016a0fb7
context_sha256: bf9618bc8517f4e587292ce6eeac8cf49f8e9bbfcb6adc3abf1bdeae4e42c593
generated_at: 2026-12-14T09:29:15.822460+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/tier-parity/tier-parity.yaml

## Purpose
Configuration for the tier-parity audit, read by `tier-parity.ts`. It defines the three tiers of the project (empty, core, shop) and lists the differences permitted between them. The rule is that files outside `src/modules/` must be identical on every tier, apart from what this file lists.

## Key elements
- **`tiers`**: The tiers in merge-forward order, each with a `name` and the `ref` (branch) that holds it in this checkout: `empty` → `main`, `core` → `core`, `shop` → `demo-shop`.
- **`counted`**: Folders that differ with the modules by design: `docs/`, `tests/`, `public/`, `cypress/`, `.claude/`, `.2brain/`. These are counted in the report but never listed individually.
- **`allowed`**: Exceptions to the identical-files rule. Each entry has `between` (a pair of tiers), `path`, and `reason`. A path ending in `/` is a folder, and anything else is a single file. The entries are grouped by comment into:
  - Package and docs files: `package.json`, the lockfile, `README.md`, and `DESIGN.md` (shop only).
  - Deploy and services (group 1): `.env-example`, `INSTALL.md`, `docker-compose.production.yml`, `docker/` entrypoint and nginx files, and `index.html`.
  - Generated or assembled from the tier's modules (group 3): `openapi.yaml`, `asyncapi.yaml`, files under `contracts/`, plus the measured or generated tables (the eslint suppressions table, the e2e spec-seconds table, and the mutation baseline table).
  - Shared register (group 4): `scripts/audit/ui-guidelines/register.yaml`.
  - Shared files that only a later tier has (group 5): `scripts/e2e/cents.ts`, `src/infrastructure/http/keepalive.ts`, `src/infrastructure/utils/country-codes.ts`, `src/kernel/order-link.ts`, `src/kernel/work-counts.ts`.
  - Decided per tier (group 6): `CLAUDE.md` (core ↔ shop).

## Relationships
- `scripts/audit/tier-parity/tier-parity.ts` is the only neighbor. It reads this file, as stated in the header comment.

## Notes
- Allowances are per tier pair, so the same path usually appears twice, once for `[empty, core]` and once for `[core, shop]`. Adding an exception for one pair does not cover the other.
- Not every path is allowed on both pairs. `DESIGN.md`, the mutation baseline table, the `register.yaml` register, the group 5 files, and `CLAUDE.md` are listed only for `[core, shop]`. `contracts/cookies.yaml` is listed only for `[empty, core]`.
- The group numbering in the comments skips 2.
- The header says the tool compares `main`, `core`, and `demo-shop`, with `poc-shop-frontend` checked out here as the shop.
- The `reason` for `README.md` and `CLAUDE.md` is tier-specific prose; the other reasons are repeated verbatim per category.
