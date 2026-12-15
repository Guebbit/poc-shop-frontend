---
source: src/modules/cart/browser-storage.yaml
source_sha256: 2e6e548e4672a9567f02ea548b14f515a4741e4a79b502c8cb6114125bf97bc7
context_sha256: d497b6f1149fa037c4274aa2fe578107a8ca27b355ad01489452548c89775db3
generated_at: 2026-12-14T10:46:58.905274+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/browser-storage.yaml

## Purpose
Declares the browser storage entries (localStorage and sessionStorage) that the cart module leaves in a visitor's browser. Per its header comment, these rows are joined with the shell's rows by `npm run regenerate`. The format is described in `shared/rules/browser-storage.yaml`.

## Key elements
All entries sit under the top-level `items:` map. Each one is set by `frontend`, has `necessity: necessary` and `group: cart`.

- `guestCart` — name `guest-cart`, `localStorage`.
- `guestCartMergeAttempt` — name `guest-cart-merge-attempt`, `localStorage`.
- `checkoutDraft` — name `checkout-draft:`, `sessionStorage`. The trailing colon marks a prefix, and the signed-in user's id follows it.
- `checkoutAttempt` — name `checkout-attempt`, `sessionStorage`.

## Relationships
- `shared/rules/browser-storage.yaml` defines the format these rows follow. This file's header comment points to it for that.
- The shell's rows are combined with this file's by `npm run regenerate`. The shell's files are not shown here.

## Notes
- For `checkoutDraft`, the `name` is a key prefix rather than a full key name. The `:` is part of the value, so it is quoted in the YAML.
- Item keys (e.g. `guestCart`) are camelCase identifiers. The `name` values are kebab-case strings, which are the actual storage keys.
