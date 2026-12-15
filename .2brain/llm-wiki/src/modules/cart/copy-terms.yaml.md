---
source: src/modules/cart/copy-terms.yaml
source_sha256: 7182309d346b327d23274bfe9216243a3d23e4f0a322e055b398267a54c2976d
context_sha256: 4706a20fedafba638ef5ba6350bb1cce3895d9a343474f7e04f78ff8ab8db069
generated_at: 2026-12-14T10:50:17.712907+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/copy-terms.yaml

## Purpose
Holds the cart module's own terminology rules for UI copy. It maps discouraged words to the preferred term, per language, so the shopper-facing container is called "cart" (English) or "carrello" (Italian) on every screen.

## Key elements
- `terms` — top-level map, keyed by language code.
- `terms.en` — maps `basket` to `cart`.
- `terms.it` — maps `cestino` to `carrello`.

## Relationships
- `shared/rules/copy-terms.yaml` — the shared counterpart. Per the header comment, this file is merged with it by `npm run regenerate` into a generated TypeScript file.

## Notes
- The merged output is generated. Edit the YAML sources and rerun `npm run regenerate` rather than editing the generated file directly.
- The file only holds cart-specific terms. Terms shared across modules belong in the shared rules file.
