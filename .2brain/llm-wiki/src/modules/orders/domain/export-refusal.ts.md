---
source: src/modules/orders/domain/export-refusal.ts
source_sha256: 1f19ec54fa0f982d817796a34a7645327bdf260b6ee0f54b925d20c198ec2173
context_sha256: 6ec2bc98a8dc6219e8f5b76fb09c65459f7429d6bb87c9e6cf7513d361450d36
generated_at: 2026-12-14T11:53:05.038069+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/domain/export-refusal.ts

## Purpose
A pure helper that classifies a rejected `GET /orders/export` request into one of the two refusals the screen has dedicated wording for. Anything else is left to the generic failure message.

## Key elements
- `ExportRefusal`: the type `'too-large' | 'rate-limited'`.
- `exportRefusalOf(error: unknown): ExportRefusal | undefined`: reads `status` and the first entry of `errors[]` from the rejection value.
  - Status `429` returns `'rate-limited'`. This means the per-account export budget is spent.
  - Status `422` with first error `code === 'ORDER_EXPORT_TOO_LARGE'` returns `'too-large'`. This means the filters match more rows than the server's cap.
  - Anything else returns `undefined`. That includes non-object input, a missing or empty `errors` array, and a 422 with a different code.

## Relationships
- `src/modules/orders/domain/index.ts` is a neighbor in the domain module. The file shows no import or export links, so how it is wired up there is not visible here.
- `src/modules/orders/views/OrdersList.vue` is a neighbor, apparently the screen that words these refusals. This file does not show how the view calls it.
- `src/modules/orders/tests/timeline-domain.spec.ts` is a neighbor in the tests. This file does not show what the spec covers.

## Notes
- The helper has no imports and no side effects. It narrows `unknown` defensively and never throws.
- The 429 check does not look at error codes. Only the 422 case needs the `ORDER_EXPORT_TOO_LARGE` code.
- Only the first error in `errors[]` is checked for the code.
- The expected input is the reject envelope built by the HTTP layer, with `status` and `errors[]`.
