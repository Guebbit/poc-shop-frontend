---
source: src/modules/webhooks/routes.ts
source_sha256: feff0bcc6016c68bcbde5c7b04be5117af97a4e2d410702e5e71121efe870dc5
context_sha256: 6a18b17d1c719ebfed606aaa4238cbc8b5d47ada0250603b15a1106dbf5880fe
generated_at: 2026-12-14T13:14:16.434993+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/routes.ts

## Purpose
Route table for the webhooks module. Each record pairs a path with a lazy-loaded view and the access rule the router guard checks. Permissions are per action, so a role that can only read reaches the list and detail screens but not create or edit.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (checked with `satisfies RouteRecordRaw[]`). It is "mounted under the app's module registry".
- **Routes** (all use `meta.access: 'auth'`):

| Name | Path | `can` rule | View |
|---|---|---|---|
| `WebhooksList` | `webhooks/subscriptions` | `read` `WebhookSubscription` | `WebhooksList.vue` |
| `WebhookCreate` | `webhooks/subscriptions/create` | `create` `WebhookSubscription` | `WebhookCreate.vue` |
| `WebhookTarget` | `webhooks/subscriptions/:id` | `read` `WebhookSubscription` | `WebhookTarget.vue` (`props: true`) |
| `WebhookEdit` | `webhooks/subscriptions/:id/edit` | `update` `WebhookSubscription` | `WebhookEdit.vue` (`props: true`) |
| `WebhookDeliveries` | `webhooks/deliveries` | `read` `WebhookSubscription` | `WebhookDeliveries.vue` |

- **`meta.title`**: an i18n key for each page, such as `webhooks-list-page.page-title`.
- **`component`**: each view is loaded with a dynamic `import()` from `./views/`.

## Relationships
- `src/modules/webhooks/module.ts` is the module definition in the same folder. It is presumably where this route table is registered, but that wiring is not visible in this file.
- `src/modules/webhooks/tests/routes.spec.ts` is the spec for this file.

## Notes
- The paths have no leading slash, so they are relative to wherever the module registry mounts them.
- The deliveries screen is guarded by `read` on `WebhookSubscription`. No separate delivery resource is used.
- `webhooks/subscriptions/create` is declared before `webhooks/subscriptions/:id`. This keeps the literal path ahead of the dynamic one.
- The `:id` routes set `props: true`, so the route param is passed to the view as a prop.
