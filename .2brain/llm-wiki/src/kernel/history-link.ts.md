---
source: src/kernel/history-link.ts
source_sha256: 262af84d83650cf7649faabdbc90b9236ffd5e5f827169ec9e62dfa92181bf4f
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:05:28.958192+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/history-link.ts

## Purpose
Provides the link for the "History" button on a staff record page. It points at the audit log filtered to that record (`GET /audit?target=<id>`). The link is only produced when the audit route exists in the build and the current visitor is allowed to access it.

## Key elements
- `useHistoryLink(target)`: a composable to call from `setup`.
  - `target` is a `MaybeRefOrGetter<string | undefined>`: a record id, or a tag for records keyed by one. An empty value hides the button.
  - It returns a `computed` that resolves to a locale-prefixed route location for the button's `:to`, or `undefined` when the button must stay hidden.
  - Inside the computed:
    1. Returns `undefined` if the target is empty.
    2. Calls `linkIfRouted(router, 'AuditLog', undefined, { target: id })`. This checks that the route is present, via the router's `hasRoute`.
    3. Resolves the link with `router.resolve(link).meta` and checks `canAccess(meta, session)`.
    4. Wraps the link with `routerLinkI18n(link)`.

## Relationships
The dependency graph lists no neighbors, so there are no graph-tracked interactions. The file only uses its imports: `linkIfRouted`, `canAccess`, `useSessionStore` and `routerLinkI18n` from other modules, plus `useRouter` from `vue-router` and `computed`/`toValue` from `vue`.

## Notes
- The `AuditLog` route belongs to a sibling and is referenced only by name. The two checks are separate: whether an audit log exists in the build, and whether this visitor may see it.
- It must be called in `setup`, because it uses `useRouter` and `useSessionStore`.
