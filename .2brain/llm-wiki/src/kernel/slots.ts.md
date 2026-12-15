---
source: src/kernel/slots.ts
source_sha256: a6b647a8f74648c9094a56eea0e09c03d048e476e42504820511262e99d43d99
context_sha256: a0b8db72d43997b929ff964adff03070bbde5a357632de5acb02dc1189f0e5a4
generated_at: 2026-12-14T10:06:46.546269+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/slots.ts

## Purpose
Defines the extension-point mechanism. A module *owns* a slot (a place in one of its views), and other modules *contribute* components to it through their manifest's `slots` field. The owner calls `useSlot(name)` and renders whatever arrives, so the dependency runs contributor → owner and the owner never imports its contributors. For example, the product page can offer "add to cart" without `products` knowing the cart exists.

## Key elements
- **`SlotNames`** (interface): the registry of every slot name. It declares the shell's slots and the framework's slots (`app-bar`, `profile-sections`, `app-banners`, `app-dialogs`, `human-check`, `home`, `app-footer`). Each slot's doc comment describes where it renders and what props it receives (for example, `human-check` emits `solved(token: string)`). Modules add their own slots by declaration merging into this interface.
- **`SlotName`** (type): `keyof SlotNames`, so it includes slots merged in by modules.
- **`Slots`** (type): `Partial<Record<SlotName, Component[]>>`, the collected contributions per slot, in module order.
- **`SLOTS_KEY`** (const): the `InjectionKey<Slots>` (`Symbol('module-slots')`) under which the composition root provides the collected slots.
- **`useSlot(name)`**: returns `inject(SLOTS_KEY, {})[name] ?? []`, so it returns an empty array if nothing is provided or nobody contributes.

## Relationships
- The composition root collects every enabled module's contributions once with `collectModuleSlots` and provides them under `SLOTS_KEY`. That function is not defined in this file.
- Contributing modules declare their components in their manifest's `slots` field. Owning modules declare their slot names by merging into `SlotNames`.
- `docs/understand/extension-points.md` and `docs/understand/modules.md` are the documentation neighbors for this concept.

## Notes
- The kernel knows nothing about Pinia or what a slot's component does. It names only the shell's slots and `profile-sections`. In practice, the interface also lists a few module-specific slots in its doc comments (`human-check`, `home`, `app-footer`).
- If a module fills a slot whose owner is not installed, `type-check-only` fails. This is intentional, because the contribution would have nowhere to render.
- Contributions to `app-bar` are mounted for guests too, so each contribution must handle its own visibility.
- `useSlot` must be called where `inject` works, such as in a component's `setup`.
