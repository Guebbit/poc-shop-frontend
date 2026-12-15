---
source: src/modules/webhooks/module.ts
source_sha256: 30f5d6d0e0b38a0e1dc6038d3b74fd83580122f90fb7a83751d717d401b79236
context_sha256: bbc3401af3f95347fa29854120f6de88dac24d404359d3c1c8e6cf4901332748
generated_at: 2026-12-14T13:13:48.888523+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/module.ts

## Purpose
Module manifest for webhook subscription management. It registers the webhooks routes, navigation entries, audit target, response schemas and locale loaders with the app's module registry (`AppModule`). The module has no dependencies on other modules. It manages subscriptions, the signing secret ring and the delivery log. The events behind them come from backend modules (orders, payments, returns, delivery) through the backend's domain-event bus.

## Key elements
- **Default export** (`satisfies AppModule`) with `name: 'webhooks'`.
- **`routes`**: imported from `./routes`.
- **`loadingKeys: ['webhooks']`**: the loading key registered for this module.
- **`navigation`**: two entries in the `admin` section.
  - `WebhooksList` (order 48, `Webhook` icon, label `navigation.label-webhooks`) has a `badge` that calls `useAutoDisabledBadge()`. The badge counts subscriptions the failure guard switched off.
  - `WebhookDeliveries` (order 49, `History` icon, label `navigation.label-webhook-deliveries`) has no badge.
  - Subscriptions and the delivery log get separate entries because they are different jobs: creating, rotating and removing versus reading and replaying.
- **`auditTargets`**: maps `webhook_subscription` to the `WebhookTarget` route, so the audit log can link to a subscription's page.
- **`responseSchemas`**: lazy-loads `webhooksResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy-loaded `en` and `it` JSON dictionaries, wrapped with `dictionary` from `@/kernel/registry`.
- **`devBlocks`**: a "Tell other systems" block that exists only when `import.meta.env.DEV` is true and is `undefined` otherwise. It links to `WebhooksList`, `WebhookCreate` and `WebhookDeliveries`, and points to `docs/modules/webhooks.md`. Some lines are marked `serverOnly`. They describe server behaviour: signing and retries, auto-disable after five consecutive given-up deliveries (the first at least three days old), and refusal of internal-network addresses.

## Relationships
- `src/modules/webhooks/routes.ts`: provides the route definitions. The route names used here (`WebhooksList`, `WebhookCreate`, `WebhookDeliveries`, `WebhookTarget`) are referenced by name.
- `src/modules/webhooks/composables/use-auto-disabled-badge.ts`: supplies `useAutoDisabledBadge`, which drives the `WebhooksList` nav badge.
- `src/modules/webhooks/tests/auto-disabled-badge.spec.ts` and `src/modules/webhooks/tests/record-targets.spec.ts`: test files in the same module. From the names, they cover the badge and the record-target behaviour.

## Notes
- `devBlocks` text is gated on `import.meta.env.DEV`. The source comment says Vite folds this to false in a build, so the text does not reach production.
- The doc comment points to `docs/modules/webhooks.md`, section "Its neighbourhood", for the context map. The module's subdomain is `generic`.
