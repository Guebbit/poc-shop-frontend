---
source: src/modules/webhooks/module.ts
source_sha256: 30f5d6d0e0b38a0e1dc6038d3b74fd83580122f90fb7a83751d717d401b79236
context_sha256: f4fc58606922f31f4e8e452744e741a7cc6a5476952e2b587177259b7dd56424
generated_at: 2026-12-19T11:54:26.111671+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/module.ts

## Purpose
Module manifest for webhook subscription management. It registers the webhooks routes, navigation entries, audit targets, response schemas and locale loaders with the app's module registry. It covers subscriptions (create, rotate secret, remove) and the delivery log (read, replay). It depends on no other frontend module.

## Key elements
- **Default export**: an object that `satisfies AppModule` (from `@/kernel/registry`) with `name: 'webhooks'`.
- **`devBlocks`**: set only when `import.meta.env.DEV` is true, otherwise `undefined`. It holds one "Tell other systems" block that links to `docs/modules/webhooks.md`. Its lines point at the `WebhooksList`, `WebhookCreate` and `WebhookDeliveries` routes. Two lines are marked `serverOnly`: signing/retry/auto-disable behavior, and refusal of addresses inside the network.
- **`loadingKeys`**: `['webhooks']`.
- **`routes`**: imported from `./routes`.
- **`auditTargets`**: maps `webhook_subscription` to the `WebhookTarget` route, so the audit log can link to a subscription's page.
- **`navigation`**: two entries, both in the `admin` section.
  - `WebhooksList` has order 48, the `Webhook` icon and label `navigation.label-webhooks`. Its `badge` calls `useAutoDisabledBadge()`.
  - `WebhookDeliveries` has order 49, the `History` icon and label `navigation.label-webhook-deliveries`.
- **`responseSchemas`**: lazy import of `./response-schemas`, returning `webhooksResponseSchemas`.
- **`locales`**: lazy-loaded `en` and `it` JSON dictionaries, wrapped with `dictionary`.

## Relationships
- `src/modules/webhooks/routes.ts` supplies the route definitions. The nav names, the dev-block routes and the `WebhookTarget` audit target must match route names defined there.
- `src/modules/webhooks/composables/use-auto-disabled-badge.ts` provides `useAutoDisabledBadge`, which drives the `WebhooksList` nav badge. The comment describes it as the list's own total of subscriptions the failure guard switched off. `src/modules/webhooks/tests/auto-disabled-badge.spec.ts` covers it.
- `src/modules/webhooks/tests/record-targets.spec.ts` is a related test. Its content isn't shown here, so the exact link is not documented.
- `scripts/audit/spec-gaps/SKILL.md` is linked in the dependency graph. The file shows no direct interaction with it.

## Notes
- There are two nav entries because subscriptions and the delivery log are different jobs. The `tasks` module splits its public form and admin page the same way.
- Subscriptions and deliveries come from backend modules publishing public events on the backend's domain-event bus. This module imports none of those backend modules.
- The `devBlocks` text is dev-only. Vite folds `import.meta.env.DEV` to false in a build, so none of it reaches production.
- Per the in-file `devBlocks` text, auto-disable happens after five consecutive given-up deliveries, the first at least three days ago. That runs on the server, not in this module.
- The module's doc comment points to `docs/modules/webhooks.md` § "Its neighbourhood" for the context map. It lists the subdomain as `generic`.
