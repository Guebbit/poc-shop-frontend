---
source: tests/support/unit/axe.ts
source_sha256: 94c602cb72c7d01b5f1beebbb3d4703bcb2a2e5a50569b4c04aee71da99748fb
context_sha256: fcedfad4f0206122160873e1e3b8c50ff0996d07d8c2ea4e9006e9a4db82fee8
generated_at: 2026-12-14T14:31:44.560394+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/axe.ts

## Purpose
Shared axe-core helper for unit accessibility specs. Every unit a11y spec runs its audit through this file, so the jsdom-specific axe options live in one place and failures print as readable lines.

## Key elements
- `axeViolations(root = document.body, options = JSDOM_OPTIONS): Promise<string[]>` — runs `axe.run` on the subtree and maps each violation to `"<rule id>: <first node html>"`. An empty array means clean, so specs assert `toEqual([])`.
- `JSDOM_OPTIONS` (module-private `RunOptions`) — the default options:
  - `color-contrast` disabled, because jsdom computes no styles or layout.
  - `region` disabled, because it expects a whole page, not a mounted component.
  - `identical-links-same-purpose` (WCAG 2.4.9, AAA) enabled, because it is outside axe's default tags.

## Relationships
Imported by the unit specs listed as neighbors:
- `cart-view.spec.ts`
- `guest-cart-view.spec.ts`
- `merge-report-alert.spec.ts`
- `notifications-bell.spec.ts`
- `tours.spec.ts`
- `translation-tabs.spec.ts`

The file's comments say the bell spec asserts that two notices read differently. That is how the `identical-links-same-purpose` rule is covered (see Notes).

## Notes
- Passing `options` replaces the jsdom defaults rather than merging with them. A spec that scopes to named rules must therefore decide for itself whether to disable `color-contrast` and `region`.
- Only `violations` are read. axe reports `identical-links-same-purpose` only as "pass" or "incomplete", never as a violation, so this helper cannot fail on it. The rule is enabled, but any real check on it has to be asserted separately.
- Only the first node's HTML is reported for each violation.
