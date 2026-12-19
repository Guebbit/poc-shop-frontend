---
source: scripts/audit/tier-parity/tier-parity.yaml
source_sha256: 4f1127732394cd9c62028f5208728268ddb8f6a7fc43aab40f2719f2d3166694
context_sha256: fba73a00a3132e48345a25a9267bf180bb6855c4eff0afb7ba5290913d457553
generated_at: 2026-12-19T10:47:33.066523+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/tier-parity/tier-parity.yaml

## Purpose
Configuration read by `tier-parity.ts`. It defines the three project tiers and lists the differences allowed between them. The rule is that files outside `src/modules/` must be identical on every tier, except for what this file lists. The tool compares the empty tier (`main`), core (`core`) and the shop (`demo-shop`, with `poc-shop-frontend` checked out here).

## Key elements
- **`tiers`**: the tiers in merge-forward order. Each has a `name` and a `ref`, the branch that holds it in this checkout: `empty`→`main`, `core`→`core`, `shop`→`demo-shop`.
- **`counted`**: paths that differ from the modules by design. These are `docs/`, `tests/`, `public/`, `cypress/`, `.claude/` and `.2brain/`. They are counted in the report but never listed. A path ending in `/` is a folder, and any other path is one file.
- **`allowed`**: exemptions. Each entry has `between: [tierA, tierB]`, a `path` and a `reason`. An exemption applies only to the pair of tiers it names. The entries are grouped by comment into numbered categories:
  - Top-level files: `package.json`, `README.md`, and `DESIGN.md` (shop only). Further entries list lockfile and table-style files of the tiers, such as a package lock that follows `package.json`.
  - Category 1, deploy and services: `.env-example`, `INSTALL.md`, `docker-compose.production.yml`, the docker entrypoint script, `docker/nginx.conf` and `index.html`.
  - Category 3, generated or assembled files: `openapi.yaml`, `asyncapi.yaml`, several `contracts/*.yaml` files, and measured or generated tables with one entry per module file.
  - Category 4, a shared register: `scripts/audit/ui-guidelines/register.yaml`.
  - Category 5, shared files only a later tier has: `scripts/e2e/cents.ts`, `src/infrastructure/http/keepalive.ts`, `src/infrastructure/utils/country-codes.ts`, `src/kernel/order-link.ts` and `src/kernel/work-counts.ts`.
  - Category 6, decided per tier: `CLAUDE.md`.
  - Category 7, scheduled days: the `.github/workflows/*.yml` files `e2e-live`, `lighthouse`, `codeql`, `audit`, `image-scan`, `mutation` and `visual`, plus the Dependabot configuration under `.github/`.

## Relationships
- `scripts/audit/tier-parity/tier-parity.ts` reads this file, as the header comment states. It does the comparison.
- `scripts/audit/spec-gaps/SKILL.md` is a graph neighbor. Nothing in this file's content shows a direct interaction with it.

## Notes
- Exemptions are per tier pair, so each path is repeated for `[empty, core]` and `[core, shop]` when both pairs need it. Many files are allowed only between `core` and `shop`.
- The `empty`↔`core` pair has fewer exemptions than `core`↔`shop`. Examples are `contracts/cookies.yaml`, which is listed only for `[empty, core]`, and the Category 5 and 7 files, which are listed only for `[core, shop]`.
- The category numbering skips 2. The comments run 1, 3, 4, 5, 6, 7.
- Reasons are short free text. Some reference internal decision codes such as C124 D, C136.1 and C127.
- The Dependabot entry's reason says the shop has no npm entry. Its npm updates come in through the merge from core.
