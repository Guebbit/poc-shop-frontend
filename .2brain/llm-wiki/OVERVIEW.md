---
<<<<<<< HEAD
generated_at: 2026-12-14T15:15:27.163906+00:00
=======
generated_at: 2026-12-19T06:50:42.684836+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# Repository Overview

<<<<<<< HEAD
This is a storefront web application with a large e-commerce feature set, plus a VitePress documentation site and an extensive test suite. This page is inferred from file names and the dependency graph only, so details are unverified.

## What it appears to do

The module docs in `docs/modules/` cover the usual shop domains:

- **Catalogue and shopping:** products, cart (guest and checkout variants), wishlist, stock alerts, inventory.
- **Purchase and fulfilment:** orders, payments, delivery, returns.
- **Account:** account, addresses, users, notes, api-keys.
- **Communication and integration:** notifications, webhooks, locales and locale overrides.
- **Cross-cutting and operational:** antibot, observability (plus an observability dashboard), stats, tasks and shop-tasks, site, start, shop.

The `src/` tree has an `infrastructure` layer (`src/infrastructure/http`, `src/infrastructure/utils/logger.ts`). Test helpers reference Orval-generated schemas, which suggests an API client generated from an OpenAPI spec.
=======
This repository looks like a web frontend application with a VitePress documentation site, a large test suite, and Docker-based deployment. The description below is inferred from file names and the dependency graph. The docs themselves are the authoritative source.

## What it appears to do

- **Application code** lives under `src/`. The reference docs split it into `src/app`, `src/modules`, `src/infrastructure` and `src/ui`. The docs and file names point to a domain-driven design (`docs/understand/domain-layer-ddd.md`) with a documented design system.
- **Feature modules** each have a page under `docs/modules/`: `account`, `users`, `notes`, `api-keys`, `webhooks`, `antibot`, `site`, `start`, `locales`, `locales-overrides`, `observability` and `observability-dashboard`. `src/modules/account/index.ts` is one of the most connected files in the graph.
- **Cross-cutting infrastructure** includes `src/infrastructure/utils/logger.ts`, which about 59 files depend on.
- **Contracts and API surface** are in `contracts/` (`authorization-keys.generated.yaml`, `cookies.yaml`, `frontend-links.yaml`) and `asyncapi.yaml`. Test helpers named `orval-fixture-schema.ts` suggest the API client types are generated with Orval.
- **Deployment** uses `docker-compose.yml` and `docker-compose.production.yml`. Scripts in `docker/docker-entrypoint.d/` generate the runtime config, `security.txt` and `robots.txt` when the container starts.
- **Operations and analytics** are covered in `docs/operate/` (environment, admin dashboard, observability, Umami).
>>>>>>> core

## Testing and quality tooling

<<<<<<< HEAD
| Area | Evidence | Role |
|---|---|---|
| `src/` | `src/infrastructure/http/index.ts` (57 connections), `logger.ts` (104) | Application code, organised into feature modules over a shared infrastructure layer (HTTP and logging). |
| `tests/` | `tests/support/unit/*`, `tests/support/e2e/*`, `tests/support/stub.ts`, `cypress.config.ts` | Unit tests wired through shared helpers (`wire-modules.ts`, `fake-session.ts`, `mounted-vm.ts`, `fixtures.ts`). Cypress end-to-end tests use `steps.ts` and `harness.ts`. |
| `contracts/` and `asyncapi.yaml` | `authorization-keys.generated.yaml`, `cookies.yaml`, `frontend-links.yaml` | Declarative contracts: authorization keys, cookies, and frontend links, plus an AsyncAPI description of asynchronous messaging. |
| `docs/` | `docs/.vitepress/`, `docs/modules/`, `docs/operate/`, `docs/reference/` | VitePress site with Mermaid diagram support. It holds per-module docs, operations guides (environment, observability, admin dashboard, Umami analytics), and reference pages (contracts, endpoints, glossary, ops). |
| Deployment | `docker-compose.yml`, `docker-compose.production.yml`, `docker/docker-entrypoint.d/40-42*.sh` | Containerised deployment. Entrypoint scripts generate runtime config, `security.txt`, and `robots.txt` at container start. |

The test support files are the most heavily connected in the graph, so most feature modules appear to be covered by the shared unit and e2e harnesses.

## Where to start reading

1. `README.md`, then `INSTALL.md` for setup.
2. `ARCHITECTURE.md` and `DESIGN.md` for structure and design intent.
3. `CLAUDE.md` and `CONTRIBUTING.md` for conventions and workflow.
4. `docs/index.md`, then the relevant `docs/modules/*.md` page for the feature you are touching.
5. `docs/reference/contracts.md` and `docs/reference/endpoints.md` for the API and contract surface.
6. `docs/operate/environment.md` and `docs/operate/start.md` for configuration and running the app.
7. `src/infrastructure/http/index.ts` and `tests/support/unit/wire-modules.ts` to see how modules are wired and tested.
8. `SECURITY.md` for the security policy.
=======
- **Unit tests** are in `tests/unit`. Shared helpers in `tests/support/unit/` are the most connected files in the graph: `wire-modules.ts` (99 connections), `orval-fixture-schema.ts`, `fixtures.ts`, and `tests/support/stub.ts`.
- **End-to-end tests** use Cypress (`cypress.config.ts`) with `tests/support/e2e/steps.ts` and `harness.ts`.
- **Mutation testing** is set up in CI. `tests/unit/scripts/mutation/ci/waves.spec.ts` is among the most connected files.
- **Lighthouse** scripts live in `scripts/lighthouse/`. `evaluate.ts` has 28 connections.

## Documentation layout (`docs/`)

| Folder | Purpose |
| --- | --- |
| `understand/` | Architecture, DDD, design system, browser storage, content style |
| `modules/` | One page per feature module |
| `operate/` | Environment, start, observability, admin dashboard, Umami |
| `reference/` | Endpoints, contracts, glossary, scripts, package scripts and dependencies, and per-area source and test references |

The site is built with VitePress (`docs/.vitepress/`), including a Mermaid diagram component.

## Where to start reading

1. `README.md`, then `INSTALL.md` and `CONTRIBUTING.md`.
2. `ARCHITECTURE.md` and `docs/understand/architecture.md` for the overall structure.
3. `CLAUDE.md` for conventions aimed at AI contributors.
4. `docs/reference/src-app.md`, `src-modules.md`, `src-infrastructure.md` and `src-ui.md` to map the source tree.
5. A module page in `docs/modules/`, such as `account.md`, then the matching code in `src/modules/`.
6. `docs/reference/tests.md` and `tests-e2e.md` before changing behavior.
7. `docs/operate/environment.md` and `docs/reference/contracts.md` for configuration and external contracts.
8. `SECURITY.md` for security policy.
>>>>>>> core
