---
generated_at: 2026-12-14T15:15:27.163906+00:00
model: claude-code:claude-sonnet-5-5
---

# Repository Overview

This is a storefront web application with a large e-commerce feature set, plus a VitePress documentation site and an extensive test suite. This page is inferred from file names and the dependency graph only, so details are unverified.

## What it appears to do

The module docs in `docs/modules/` cover the usual shop domains:

- **Catalogue and shopping:** products, cart (guest and checkout variants), wishlist, stock alerts, inventory.
- **Purchase and fulfilment:** orders, payments, delivery, returns.
- **Account:** account, addresses, users, notes, api-keys.
- **Communication and integration:** notifications, webhooks, locales and locale overrides.
- **Cross-cutting and operational:** antibot, observability (plus an observability dashboard), stats, tasks and shop-tasks, site, start, shop.

The `src/` tree has an `infrastructure` layer (`src/infrastructure/http`, `src/infrastructure/utils/logger.ts`). Test helpers reference Orval-generated schemas, which suggests an API client generated from an OpenAPI spec.

## Main areas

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
