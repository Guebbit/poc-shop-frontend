---
source: src/modules/shop/tests/reset-shop.ts
source_sha256: f5ea0779746bd38f3a0f80e4d5946404651af97ff94cf2fe470e0cb6d31ec714
context_sha256: 9fe383110e25c46dd65f9ea617a25c5f967be22eb7b2465a54275381117a818b
generated_at: 2026-12-14T12:44:57.755506+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/reset-shop.ts

## Purpose
A test-only re-export of `resetShop` from the shop module. It forgets the loaded shop between test cases. The `shop` barrel doesn't publish `resetShop`, because no module has a production reason to use it. Specs in sibling modules import it from this file instead.

## Key elements
- `resetShop`: re-exported unchanged from `src/modules/shop/shop.ts`. This file defines no logic of its own.

## Relationships
- `src/modules/shop/shop.ts`: the only dependency. It defines `resetShop`, and this file re-exports it.

## Notes
- Use this file only from tests. Production code shouldn't import `resetShop`.
- The re-export exists so other modules' specs can reach `resetShop` without widening the `shop` barrel's public API.
