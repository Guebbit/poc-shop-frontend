---
generated_at: 2026-12-19T12:36:28.121241+00:00
model: claude-code:claude-sonnet-5-5
---

# Repository Overview

This repository appears to be a web storefront frontend: an e-commerce shop plus an admin/operations dashboard. It ships as a Docker image with runtime configuration, and it has a VitePress documentation site. This is inferred from the file names only, and I haven't opened any files.

## What the evidence shows

- **Commerce domains.** `docs/modules/` has one page per domain: `account`, `addresses`, `cart`, `cart-checkout`, `cart-guest`, `orders`, `payments`, `delivery`, `returns`, `inventory`, `stock-alerts`, `products`, `wishlist`, `tax-rules`, `users` and `notes`.
- **Operations and platform modules.** `docs/modules/` also covers `api-keys`, `antibot`, `webhooks`, `notifications`, `tasks`, `shop-tasks`, `stats`, `observability`, `observability-dashboard`, `locales` and `locales-overrides`. `docs/operate/admin-dashboard.md` and `docs/operate/umami.md` (Umami is a web-analytics tool) suggest an admin dashboard with analytics.
- **Contracts.** `asyncapi.yaml` describes event-driven messaging. `contracts/` holds `authorization-keys.generated.yaml`, `cookies.yaml` and `frontend-links.yaml`. `docs/reference/contracts.md` and `docs/reference/endpoints.md` document them. Tests reference "orval" fixtures, which suggests API clients are generated from OpenAPI.
- **Source layout.** Under `src/`, `src/infrastructure/utils/logger.ts` and `src/infrastructure/http/index.ts` are shared by many files, with 108 and 55 connections.
- **Tests.**
  - Shared support code lives in `tests/support/`: `unit/wire-modules.ts`, `e2e/steps.ts`, `stub.ts`, `unit/fixtures.ts` and `unit/fake-session.ts`.
  - There are unit tests, e2e tests with step definitions, and Cypress (`cypress.config.ts`).
  - Mutation testing is also present (`tests/unit/scripts/mutation/ci/waves.spec.ts`).
- **Deployment.** `docker-compose.yml` and `docker-compose.production.yml` define the stack. `docker/docker-entrypoint.d/` scripts generate the runtime config, `security.txt` and `robots.txt` when the container starts.
- **Docs site.** `docs/.vitepress/` holds the VitePress config and theme, including a Mermaid diagram component.
- **Design artifacts.** `work/polish/...` contains screenshots, such as the observability audit log, apparently kept from UI polish work.

## How the pieces relate

Each commerce or platform module has a doc page under `docs/modules/`. The contracts in `contracts/` and `asyncapi.yaml` define the interfaces. The shared infrastructure in `src/infrastructure/` (logging, HTTP) supports the code, and `tests/support/` supports the test suites. Docker and the entrypoint scripts package everything for deployment.

## Where to start reading

1. `README.md`, then `INSTALL.md` to set it up.
2. `ARCHITECTURE.md` and `DESIGN.md` for structure and rationale.
3. `CLAUDE.md` and `CONTRIBUTING.md` for working conventions, including how the project expects AI assistants and contributors to work.
4. `docs/index.md`, then `docs/modules/` for the domain you care about.
5. `docs/reference/` (`contracts.md`, `endpoints.md`, `glossary.md`) for interfaces and terms.
6. `docs/operate/` (`environment.md`, `start.md`, `observability.md`) for running and configuring it.
7. `SECURITY.md` for the security policy.
8. `src/infrastructure/` and `tests/support/` for shared code patterns.
