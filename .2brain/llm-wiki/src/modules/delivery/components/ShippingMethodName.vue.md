---
source: src/modules/delivery/components/ShippingMethodName.vue
source_sha256: 5997b7cc8c52bfa54e44c5c80540a003eab7b81f1ee8570db1e26724576c8666
context_sha256: 8c70e09364daf85ffa51a5c274608acf2c4c993694a835de884c015e523d743a
generated_at: 2026-12-14T11:09:36.712784+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/components/ShippingMethodName.vue

## Purpose
A small Vue component that renders a shipping method's human-readable name from its stable id (e.g. `standard` → "Standard"). Orders freeze the method id, so anything showing a method to a person should go through this component instead of printing the id. If the deployment has no translation for a method, the id itself is shown rather than a raw translation key.

## Key elements
- **`id` prop** (`string`, required): the shipping method id as carried by the order.
- **`i18n`**: `useI18n()` instance, used for `te` (key existence check) and `t` (translate).
- **`name` computed**: builds the key `shipping-selector.method-${id}`. Returns `i18n.t(key)` if `i18n.te(key)` is true, otherwise returns `id`.
- **Template**: a single `<span data-test="shipping-method-name">` containing `name`.

## Relationships
- `src/modules/delivery/index.ts` is the module's entry point and is the only listed graph neighbor. The file itself doesn't show how the two are connected.

## Notes
- Translation keys follow the `shipping-selector.method-<id>` convention. New methods need a matching entry in the locale messages, or they display as their raw id.
- The `id` prop is destructured directly from `defineProps`, and `name` reads it inside `computed`.
- Tests can target the component with the `data-test="shipping-method-name"` attribute.
